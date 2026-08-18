import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import type { RootState } from "../../redux/store";
import type { Application } from "../../types/Application";
import type { Job } from "../../types/Job";

import { getCandidateApplications } from "../../api/applicationApi";
import { getJobById } from "../../api/jobApi";

interface ApplicationWithJob {
  application: Application;
  job: Job | null;
}

function Applications() {
  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  const [applications, setApplications] = useState<
    ApplicationWithJob[]
  >([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const applicationData =
          await getCandidateApplications(user.id);

        const applicationsWithJobs =
          await Promise.all(
            applicationData.map(async (application) => {
              try {
                const job = await getJobById(
                  application.jobId
                );

                return {
                  application,
                  job,
                };
              } catch (error) {
                console.error(
                  `Failed to fetch job ${application.jobId}`,
                  error
                );

                return {
                  application,
                  job: null,
                };
              }
            })
          );

        setApplications(applicationsWithJobs);
      } catch (error) {
        console.error(
          "Failed to fetch applications:",
          error
        );

        setError(
          "Failed to load your applications."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [user?.id]);

  const getStatusClass = (status: string) => {
    switch (status) {
      case "Applied":
        return "bg-blue-100 text-blue-700";

      case "Shortlisted":
        return "bg-yellow-100 text-yellow-700";

      case "Interview":
        return "bg-purple-100 text-purple-700";

      case "Selected":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <p className="text-gray-500">
              Loading applications...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-xl bg-red-50 p-5 text-red-600">
            {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
      <div className="mx-auto max-w-6xl">

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            My Applications
          </h1>

          <p className="mt-1 text-gray-600">
            Track the status of jobs you have applied for.
          </p>
        </div>

        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Total Applications
          </p>

          <p className="mt-1 text-3xl font-bold text-blue-600">
            {applications.length}
          </p>
        </div>

        {applications.length === 0 && (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <div className="text-5xl">
              📄
            </div>

            <h2 className="mt-4 text-xl font-semibold text-gray-800">
              No applications yet
            </h2>

            <p className="mt-2 text-gray-500">
              You haven't applied for any jobs yet.
            </p>

            <Link
              to="/candidate/jobs"
              className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
            >
              Find Jobs
            </Link>
          </div>
        )}

        {applications.length > 0 && (
          <div className="space-y-5">
            {applications.map(
              ({ application, job }) => (
                <div
                  key={application.id}
                  className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md md:p-6"
                >
                  
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">

                    <div>
                      {job ? (
                        <>
                          <h2 className="text-xl font-bold text-gray-800">
                            {job.title}
                          </h2>

                          <p className="mt-1 font-semibold text-blue-600">
                            {job.company}
                          </p>
                        </>
                      ) : (
                        <>
                          <h2 className="text-xl font-bold text-gray-800">
                            Job #{application.jobId}
                          </h2>

                          <p className="mt-1 text-sm text-red-500">
                            Job details unavailable
                          </p>
                        </>
                      )}
                    </div>

                    <span
                      className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${getStatusClass(
                        application.status
                      )}`}
                    >
                      {application.status}
                    </span>
                  </div>

                  {job && (
                    <div className="mt-5 grid gap-3 border-t pt-5 text-sm text-gray-600 sm:grid-cols-2 lg:grid-cols-3">

                      <p>
                        <span className="font-semibold text-gray-700">
                          Location:
                        </span>{" "}
                        {job.location}
                      </p>

                      <p>
                        <span className="font-semibold text-gray-700">
                          Job Type:
                        </span>{" "}
                        {job.jobType}
                      </p>

                      <p>
                        <span className="font-semibold text-gray-700">
                          Salary:
                        </span>{" "}
                        ₹{job.salaryMin.toLocaleString()} - ₹
                        {job.salaryMax.toLocaleString()}
                      </p>

                    </div>
                  )}

                  <div className="mt-5 grid gap-3 border-t pt-5 text-sm text-gray-600 sm:grid-cols-2">

                    <p>
                      <span className="font-semibold text-gray-700">
                        Applied Date:
                      </span>{" "}
                      {application.appliedDate}
                    </p>

                    <p>
                      <span className="font-semibold text-gray-700">
                        Application Status:
                      </span>{" "}
                      {application.status}
                    </p>

                  </div>

                  {job && (
                    <div className="mt-5 border-t pt-5">
                      <Link
                        to={`/candidate/jobs/${job.id}`}
                        className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                      >
                        View Job
                      </Link>
                    </div>
                  )}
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