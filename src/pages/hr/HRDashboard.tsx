import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import axiosInstance from "../../api/axiosInstance";
import type { Job } from "../../types/Job";
import type { Application } from "../../types/Application";

function HRDashboard() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const [jobsResponse, applicationsResponse] =
          await Promise.all([
            axiosInstance.get<Job[]>("/jobs"),
            axiosInstance.get<Application[]>("/applications"),
          ]);

        setJobs(jobsResponse.data);
        setApplications(applicationsResponse.data);
      } catch (error) {
        console.error(
          "Failed to load HR dashboard:",
          error
        );

        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const totalJobs = jobs.length;

  const openJobs = jobs.filter(
    (job) => job.status === "Open"
  ).length;

  const closedJobs = jobs.filter(
    (job) => job.status === "Closed"
  ).length;

  const totalApplications = applications.length;

  const recentJobs = [...jobs]
    .sort(
      (a, b) =>
        new Date(b.postedDate).getTime() -
        new Date(a.postedDate).getTime()
    )
    .slice(0, 5);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <p className="text-gray-500">
              Loading HR dashboard...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
      <div className="mx-auto max-w-7xl">

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            HR Dashboard
          </h1>

          <p className="mt-1 text-gray-600">
            Manage your job postings and candidate
            applications.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Jobs
                </p>

                <p className="mt-2 text-3xl font-bold text-gray-800">
                  {totalJobs}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-2xl">
                💼
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Open Jobs
                </p>

                <p className="mt-2 text-3xl font-bold text-green-600">
                  {openJobs}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-2xl">
                ✓
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Closed Jobs
                </p>

                <p className="mt-2 text-3xl font-bold text-red-600">
                  {closedJobs}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-100 text-2xl">
                ✕
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Applications
                </p>

                <p className="mt-2 text-3xl font-bold text-purple-600">
                  {totalApplications}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-2xl">
                👥
              </div>
            </div>
          </div>

        </div>

        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800">
            Quick Actions
          </h2>

          <div className="mt-4 flex flex-wrap gap-3">

            <Link
              to="/hr/jobs/create"
              className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-700"
            >
              + Post New Job
            </Link>

            <Link
              to="/hr/jobs"
              className="rounded-lg border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Manage Jobs
            </Link>

            <Link
              to="/hr/applications"
              className="rounded-lg border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              View Applications
            </Link>

          </div>
        </div>

        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Recent Jobs
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Recently posted job opportunities.
              </p>
            </div>

            <Link
              to="/hr/jobs"
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              View All
            </Link>
          </div>

          {recentJobs.length === 0 ? (
            <div className="mt-6 rounded-lg bg-gray-50 p-8 text-center">
              <p className="text-gray-500">
                No jobs available.
              </p>
            </div>
          ) : (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead>
                  <tr className="border-b border-gray-200 text-sm text-gray-500">
                    <th className="px-4 py-3 font-semibold">
                      Job
                    </th>

                    <th className="px-4 py-3 font-semibold">
                      Company
                    </th>

                    <th className="px-4 py-3 font-semibold">
                      Location
                    </th>

                    <th className="px-4 py-3 font-semibold">
                      Posted
                    </th>

                    <th className="px-4 py-3 font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {recentJobs.map((job) => (
                    <tr
                      key={job.id}
                      className="border-b border-gray-100 last:border-0"
                    >
                      <td className="px-4 py-4">
                        <p className="font-semibold text-gray-800">
                          {job.title}
                        </p>
                      </td>

                      <td className="px-4 py-4 text-sm text-gray-600">
                        {job.company}
                      </td>

                      <td className="px-4 py-4 text-sm text-gray-600">
                        {job.location}
                      </td>

                      <td className="px-4 py-4 text-sm text-gray-600">
                        {job.postedDate}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            job.status === "Open"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {job.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default HRDashboard;