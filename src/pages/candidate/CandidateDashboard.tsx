import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import type { RootState } from "../../redux/store";

import axiosInstance from "../../api/axiosInstance";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  jobType: string;
  salaryMin: number;
  salaryMax: number;
  status: "Open" | "Closed";
}

interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  appliedDate: string;
  status:
    | "Applied"
    | "Shortlisted"
    | "Interview"
    | "Selected"
    | "Rejected";
}

interface SavedJob {
  id: string;
  jobId: string;
  candidateId: string;
  savedDate: string;
}

function CandidateDashboard() {
  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<
    Application[]
  >([]);
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user?.id) return;

      try {
        const [jobsResponse, applicationsResponse, savedResponse] =
          await Promise.all([
            axiosInstance.get<Job[]>("/jobs"),
            axiosInstance.get<Application[]>(
              `/applications?candidateId=${user.id}`
            ),
            axiosInstance.get<SavedJob[]>(
              `/savedJobs?candidateId=${user.id}`
            ),
          ]);

        setJobs(jobsResponse.data);
        setApplications(applicationsResponse.data);
        setSavedJobs(savedResponse.data);
      } catch (error) {
        console.error(
          "Failed to load dashboard data:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user?.id]);

  const openJobs = jobs.filter(
    (job) => job.status === "Open"
  );

  const shortlistedCount = applications.filter(
    (application) =>
      application.status === "Shortlisted"
  ).length;

  const interviewCount = applications.filter(
    (application) =>
      application.status === "Interview"
  ).length;

  const selectedCount = applications.filter(
    (application) =>
      application.status === "Selected"
  ).length;

  const getJobDetails = (jobId: string) => {
    return jobs.find((job) => job.id === jobId);
  };

  const getStatusClass = (status: Application["status"]) => {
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
      <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-gray-100">
        <p className="text-gray-500">
          Loading dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
      <div className="mx-auto max-w-7xl">

        <div className="mb-6 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white shadow-sm md:p-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-medium text-blue-100">
                Welcome back 👋
              </p>

              <h1 className="mt-1 text-3xl font-bold">
                {user?.name}
              </h1>

              <p className="mt-2 text-blue-100">
                Find your next opportunity and track
                your job applications.
              </p>
            </div>

            <Link
              to="/candidate/jobs"
              className="inline-flex w-fit rounded-lg bg-white px-5 py-2.5 font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              Find Jobs
            </Link>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Available Jobs
                </p>

                <p className="mt-2 text-3xl font-bold text-gray-800">
                  {openJobs.length}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-2xl">
                💼
              </div>
            </div>

            <Link
              to="/candidate/jobs"
              className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:underline"
            >
              Browse jobs →
            </Link>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Applications
                </p>

                <p className="mt-2 text-3xl font-bold text-gray-800">
                  {applications.length}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-2xl">
                📄
              </div>
            </div>

            <Link
              to="/candidate/applications"
              className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:underline"
            >
              View applications →
            </Link>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Saved Jobs
                </p>

                <p className="mt-2 text-3xl font-bold text-gray-800">
                  {savedJobs.length}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-100 text-2xl">
                ⭐
              </div>
            </div>

            <Link
              to="/candidate/saved-jobs"
              className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:underline"
            >
              View saved jobs →
            </Link>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Interviews
                </p>

                <p className="mt-2 text-3xl font-bold text-gray-800">
                  {interviewCount}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-2xl">
                📅
              </div>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              Upcoming interview stages
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">

          <div className="lg:col-span-2 rounded-xl bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Recent Applications
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Track your latest job applications.
                </p>
              </div>

              <Link
                to="/candidate/applications"
                className="text-sm font-semibold text-blue-600 hover:underline"
              >
                View All
              </Link>
            </div>

            {applications.length === 0 ? (
              <div className="mt-6 rounded-lg bg-gray-50 p-8 text-center">
                <p className="text-gray-500">
                  You haven't applied for any jobs yet.
                </p>

                <Link
                  to="/candidate/jobs"
                  className="mt-3 inline-block font-semibold text-blue-600 hover:underline"
                >
                  Find your first job →
                </Link>
              </div>
            ) : (
              <div className="mt-5 space-y-3">

                {applications
                  .slice()
                  .reverse()
                  .slice(0, 5)
                  .map((application) => {
                    const job = getJobDetails(
                      application.jobId
                    );

                    return (
                      <div
                        key={application.id}
                        className="flex flex-col justify-between gap-3 rounded-lg border border-gray-200 p-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <h3 className="font-semibold text-gray-800">
                            {job?.title ??
                              "Job unavailable"}
                          </h3>

                          <p className="mt-1 text-sm text-gray-500">
                            {job?.company ?? "Unknown company"}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            Applied on{" "}
                            {application.appliedDate}
                          </p>
                        </div>

                        <span
                          className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                            application.status
                          )}`}
                        >
                          {application.status}
                        </span>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">

            <h2 className="text-xl font-bold text-gray-800">
              Application Pipeline
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Your recruitment progress.
            </p>

            <div className="mt-6 space-y-5">

              <div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700">
                    Applied
                  </span>

                  <span className="font-semibold text-gray-800">
                    {applications.length}
                  </span>
                </div>

                <div className="mt-2 h-2 rounded-full bg-gray-100">
                  <div className="h-2 rounded-full bg-blue-500" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700">
                    Shortlisted
                  </span>

                  <span className="font-semibold text-gray-800">
                    {shortlistedCount}
                  </span>
                </div>

                <div className="mt-2 h-2 rounded-full bg-gray-100">
                  <div
                    className="h-2 rounded-full bg-yellow-500"
                    style={{
                      width:
                        applications.length > 0
                          ? `${Math.min(
                              (shortlistedCount /
                                applications.length) *
                                100,
                              100
                            )}%`
                          : "0%",
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700">
                    Interview
                  </span>

                  <span className="font-semibold text-gray-800">
                    {interviewCount}
                  </span>
                </div>

                <div className="mt-2 h-2 rounded-full bg-gray-100">
                  <div
                    className="h-2 rounded-full bg-purple-500"
                    style={{
                      width:
                        applications.length > 0
                          ? `${Math.min(
                              (interviewCount /
                                applications.length) *
                                100,
                              100
                            )}%`
                          : "0%",
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700">
                    Selected
                  </span>

                  <span className="font-semibold text-gray-800">
                    {selectedCount}
                  </span>
                </div>

                <div className="mt-2 h-2 rounded-full bg-gray-100">
                  <div
                    className="h-2 rounded-full bg-green-500"
                    style={{
                      width:
                        applications.length > 0
                          ? `${Math.min(
                              (selectedCount /
                                applications.length) *
                                100,
                              100
                            )}%`
                          : "0%",
                    }}
                  />
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">

          <h2 className="text-xl font-bold text-gray-800">
            Quick Actions
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <Link
              to="/candidate/jobs"
              className="rounded-lg border border-gray-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <p className="text-lg font-semibold text-gray-800">
                🔎 Find Jobs
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Search and filter available jobs.
              </p>
            </Link>

            <Link
              to="/candidate/saved-jobs"
              className="rounded-lg border border-gray-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <p className="text-lg font-semibold text-gray-800">
                ⭐ Saved Jobs
              </p>

              <p className="mt-1 text-sm text-gray-500">
                View jobs you've saved.
              </p>
            </Link>

            <Link
              to="/candidate/applications"
              className="rounded-lg border border-gray-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <p className="text-lg font-semibold text-gray-800">
                📋 Applications
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Track your application status.
              </p>
            </Link>

            <Link
              to="/candidate/profile"
              className="rounded-lg border border-gray-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <p className="text-lg font-semibold text-gray-800">
                👤 My Profile
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Update your candidate profile.
              </p>
            </Link>

          </div>
        </div>

      </div>
    </div>
  );
}

export default CandidateDashboard;