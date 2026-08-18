import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import axiosInstance from "../../api/axiosInstance";
import type { Job } from "../../types/Job";

function HRJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteLoading, setDeleteLoading] = useState<string | null>(
    null
  );

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axiosInstance.get<Job[]>("/jobs");

        setJobs(response.data);
      } catch (error) {
        console.error("Failed to fetch jobs:", error);
        setError("Failed to load jobs.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return jobs.filter((job) => {
      const matchesSearch =
        !searchValue ||
        job.title.toLowerCase().includes(searchValue) ||
        job.company.toLowerCase().includes(searchValue);

      const matchesStatus =
        !status || job.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [jobs, search, status]);

  const handleDelete = async (jobId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeleteLoading(jobId);
      setError("");

      await axiosInstance.delete(`/jobs/${jobId}`);

      setJobs((prevJobs) =>
        prevJobs.filter((job) => job.id !== jobId)
      );
    } catch (error) {
      console.error("Failed to delete job:", error);
      setError("Failed to delete job.");
    } finally {
      setDeleteLoading(null);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setStatus("");
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
      <div className="mx-auto max-w-7xl">

        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Manage Jobs
            </h1>

            <p className="mt-1 text-gray-600">
              Create, edit and manage your job postings.
            </p>
          </div>

          <Link
            to="/hr/jobs/create"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-center font-semibold text-white transition hover:bg-blue-700"
          >
            + Post New Job
          </Link>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="grid gap-4 md:grid-cols-[1fr_220px_auto]">

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Search
              </label>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by job title or company"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-blue-500"
              >
                <option value="">All Status</option>
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={clearFilters}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 font-semibold text-gray-700 hover:bg-gray-50 md:w-auto"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-sm text-gray-600">
            {filteredJobs.length} jobs found
          </p>
        </div>

        {loading && (
          <div className="mt-5 rounded-xl bg-white p-10 text-center shadow-sm">
            <p className="text-gray-500">
              Loading jobs...
            </p>
          </div>
        )}

        {!loading && filteredJobs.length === 0 && (
          <div className="mt-5 rounded-xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800">
              No jobs found
            </h2>

            <p className="mt-2 text-gray-500">
              Try changing your search or filters.
            </p>
          </div>
        )}

        {!loading && filteredJobs.length > 0 && (
          <div className="mt-5 overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] text-left">

                <thead className="border-b border-gray-200 bg-gray-50">
                  <tr className="text-sm text-gray-600">

                    <th className="px-5 py-4 font-semibold">
                      Job
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Company
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Location
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Job Type
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Salary
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Status
                    </th>

                    <th className="px-5 py-4 text-right font-semibold">
                      Actions
                    </th>

                  </tr>
                </thead>

                <tbody>
                  {filteredJobs.map((job) => (
                    <tr
                      key={job.id}
                      className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                    >

                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-800">
                          {job.title}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Posted: {job.postedDate}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {job.company}
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {job.location}
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {job.jobType}
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        ₹{job.salaryMin.toLocaleString()} - ₹
                        {job.salaryMax.toLocaleString()}
                      </td>

                      <td className="px-5 py-4">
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

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">

                          <Link
                            to={`/hr/jobs/edit/${job.id}`}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                          >
                            Edit
                          </Link>

                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(job.id)
                            }
                            disabled={
                              deleteLoading === job.id
                            }
                            className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {deleteLoading === job.id
                              ? "Deleting..."
                              : "Delete"}
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default HRJobs;