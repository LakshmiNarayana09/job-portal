import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";

import type { RootState } from "../../redux/store";

import type { Application } from "../../types/Application";
import type { Job } from "../../types/Job";
import type { User } from "../../types/User";

import axiosInstance from "../../api/axiosInstance";

type ApplicationStatus =
  | "Applied"
  | "Shortlisted"
  | "Rejected"
  | "Selected";

interface ApplicationRow extends Application {
  job?: Job;
  candidate?: User;
}

function Applications() {
  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  const [applications, setApplications] = useState<
    ApplicationRow[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  useEffect(() => {
    const fetchApplications = async () => {
      if (!user?.id) {
        setError("HR user is not authenticated.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const jobsResponse =
          await axiosInstance.get<Job[]>("/jobs");

        const hrJobs = jobsResponse.data.filter(
          (job) => job.hrId === user.id
        );

        const applicationsResponse =
          await axiosInstance.get<Application[]>(
            "/applications"
          );

        const usersResponse =
          await axiosInstance.get<User[]>("/users");

        const hrJobIds = new Set(
          hrJobs.map((job) => job.id)
        );

        const hrApplications =
          applicationsResponse.data.filter((application) =>
            hrJobIds.has(application.jobId)
          );

        const rows: ApplicationRow[] =
          hrApplications.map((application) => ({
            ...application,

            job: hrJobs.find(
              (job) => job.id === application.jobId
            ),

            candidate: usersResponse.data.find(
              (user) =>
                user.id === application.candidateId &&
                user.role === "CANDIDATE"
            ),
          }));

        setApplications(rows);
      } catch (error) {
        console.error(
          "Failed to load applications:",
          error
        );

        setError(
          "Failed to load applications."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [user?.id]);

  const filteredApplications = useMemo(() => {
    if (statusFilter === "All") {
      return applications;
    }

    return applications.filter(
      (application) =>
        application.status === statusFilter
    );
  }, [applications, statusFilter]);

  const updateApplicationStatus = async (
    applicationId: string,
    status: ApplicationStatus
  ) => {
    try {
      await axiosInstance.patch(
        `/applications/${applicationId}`,
        {
          status,
        }
      );

      setApplications((prev) =>
        prev.map((application) =>
          application.id === applicationId
            ? {
                ...application,
                status,
              }
            : application
        )
      );
    } catch (error) {
      console.error(
        "Failed to update application:",
        error
      );

      setError(
        "Failed to update application status."
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
        <div className="mx-auto max-w-7xl rounded-xl bg-white p-10 text-center shadow-sm">
          <p className="text-gray-500">
            Loading applications...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
      <div className="mx-auto max-w-7xl">

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Applications
          </h1>

          <p className="mt-1 text-gray-600">
            Review and manage candidate applications.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Total Applications
            </p>

            <p className="mt-2 text-3xl font-bold text-gray-800">
              {applications.length}
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Applied
            </p>

            <p className="mt-2 text-3xl font-bold text-blue-600">
              {
                applications.filter(
                  (application) =>
                    application.status === "Applied"
                ).length
              }
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Shortlisted
            </p>

            <p className="mt-2 text-3xl font-bold text-yellow-600">
              {
                applications.filter(
                  (application) =>
                    application.status === "Shortlisted"
                ).length
              }
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Selected
            </p>

            <p className="mt-2 text-3xl font-bold text-green-600">
              {
                applications.filter(
                  (application) =>
                    application.status === "Selected"
                ).length
              }
            </p>
          </div>

        </div>

        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <div className="max-w-xs">
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Filter by Status
            </label>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
            >
              <option value="All">
                All Applications
              </option>

              <option value="Applied">
                Applied
              </option>

              <option value="Shortlisted">
                Shortlisted
              </option>

              <option value="Rejected">
                Rejected
              </option>

              <option value="Selected">
                Selected
              </option>
            </select>
          </div>
        </div>

        {filteredApplications.length === 0 && (
          <div className="rounded-xl bg-white p-12 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800">
              No applications found
            </h2>

            <p className="mt-2 text-gray-500">
              There are no applications matching
              your filter.
            </p>
          </div>
        )}

        {filteredApplications.length > 0 && (
          <div className="hidden overflow-hidden rounded-xl bg-white shadow-sm md:block">

            <div className="overflow-x-auto">
              <table className="w-full">

                <thead className="border-b bg-gray-50">
                  <tr>
                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                      Candidate
                    </th>

                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                      Job
                    </th>

                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                      Applied Date
                    </th>

                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                      Status
                    </th>

                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">

                  {filteredApplications.map(
                    (application) => (
                      <tr
                        key={application.id}
                        className="hover:bg-gray-50"
                      >
                        <td className="px-5 py-4">
                          <p className="font-semibold text-gray-800">
                            {application.candidate
                              ?.name ||
                              "Unknown Candidate"}
                          </p>

                          <p className="text-sm text-gray-500">
                            {application.candidate
                              ?.email || "-"}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-medium text-gray-800">
                            {application.job
                              ?.title || "-"}
                          </p>

                          <p className="text-sm text-gray-500">
                            {application.job
                              ?.company || "-"}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {application.appliedDate}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              application.status ===
                              "Applied"
                                ? "bg-blue-100 text-blue-700"
                                : application.status ===
                                  "Shortlisted"
                                ? "bg-yellow-100 text-yellow-700"
                                : application.status ===
                                  "Selected"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {application.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <select
                            value={
                              application.status
                            }
                            onChange={(e) =>
                              updateApplicationStatus(
                                application.id,
                                e.target
                                  .value as ApplicationStatus
                              )
                            }
                            className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                          >
                            <option value="Applied">
                              Applied
                            </option>

                            <option value="Shortlisted">
                              Shortlisted
                            </option>

                            <option value="Rejected">
                              Rejected
                            </option>

                            <option value="Selected">
                              Selected
                            </option>
                          </select>
                        </td>

                      </tr>
                    )
                  )}

                </tbody>
              </table>
            </div>
          </div>
        )}

        {filteredApplications.length > 0 && (
          <div className="space-y-4 md:hidden">

            {filteredApplications.map(
              (application) => (
                <div
                  key={application.id}
                  className="rounded-xl bg-white p-5 shadow-sm"
                >

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-bold text-gray-800">
                        {application.candidate
                          ?.name ||
                          "Unknown Candidate"}
                      </h2>

                      <p className="text-sm text-gray-500">
                        {application.candidate
                          ?.email || "-"}
                      </p>
                    </div>

                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                      {application.status}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm">
                    <p>
                      <span className="font-medium text-gray-700">
                        Job:
                      </span>{" "}
                      {application.job?.title || "-"}
                    </p>

                    <p>
                      <span className="font-medium text-gray-700">
                        Company:
                      </span>{" "}
                      {application.job?.company || "-"}
                    </p>

                    <p>
                      <span className="font-medium text-gray-700">
                        Applied:
                      </span>{" "}
                      {application.appliedDate}
                    </p>
                  </div>

                  <div className="mt-4">
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Update Status
                    </label>

                    <select
                      value={application.status}
                      onChange={(e) =>
                        updateApplicationStatus(
                          application.id,
                          e.target
                            .value as ApplicationStatus
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-blue-500"
                    >
                      <option value="Applied">
                        Applied
                      </option>

                      <option value="Shortlisted">
                        Shortlisted
                      </option>

                      <option value="Rejected">
                        Rejected
                      </option>

                      <option value="Selected">
                        Selected
                      </option>
                    </select>
                  </div>

                </div>
              )
            )}

          </div>
        )}

      </div>
    </div>
  );
}

export default Applications;