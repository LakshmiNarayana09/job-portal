import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import type { RootState } from "../../redux/store";
import type { Job } from "../../types/Job";
import type { SavedJob } from "../../types/SavedJob";

import { getSavedJobs, unsaveJob } from "../../api/savedApi";
import { getJobs } from "../../api/jobApi";

function SavedJobs() {
  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  const [savedJobs, setSavedJobs] = useState<
    SavedJob[]
  >([]);

  const [jobs, setJobs] = useState<Job[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [removingId, setRemovingId] = useState<
    string | null
  >(null);

  useEffect(() => {
    const fetchSavedJobs = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const [savedData, jobsData] = await Promise.all([
          getSavedJobs(user.id),
          getJobs(),
        ]);

        setSavedJobs(savedData);
        setJobs(jobsData);
      } catch (error) {
        console.error(
          "Failed to load saved jobs:",
          error
        );

        setError("Failed to load saved jobs.");
      } finally {
        setLoading(false);
      }
    };

    fetchSavedJobs();
  }, [user?.id]);

  const handleRemove = async (savedJobId: string) => {
    try {
      setRemovingId(savedJobId);

      await unsaveJob(savedJobId);

      setSavedJobs((previous) =>
        previous.filter(
          (savedJob) => savedJob.id !== savedJobId
        )
      );
    } catch (error) {
      console.error(
        "Failed to remove saved job:",
        error
      );

      setError("Failed to remove saved job.");
    } finally {
      setRemovingId(null);
    }
  };

  const savedJobCards = savedJobs
    .map((savedJob) => {
      const job = jobs.find(
        (job) => job.id === savedJob.jobId
      );

      return {
        savedJob,
        job,
      };
    })
    .filter(
      (
        item
      ): item is {
        savedJob: SavedJob;
        job: Job;
      } => Boolean(item.job)
    );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 px-4 py-8 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <p className="text-gray-500">
              Loading saved jobs...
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
            Saved Jobs
          </h1>

          <p className="mt-1 text-gray-600">
            Jobs you saved for later.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {savedJobCards.length === 0 && (
          <div className="rounded-xl bg-white p-12 text-center shadow-sm">
            <div className="text-5xl">
              ☆
            </div>

            <h2 className="mt-4 text-xl font-semibold text-gray-800">
              No saved jobs
            </h2>

            <p className="mt-2 text-gray-500">
              You haven't saved any jobs yet.
            </p>

            <Link
              to="/candidate/jobs"
              className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
            >
              Find Jobs
            </Link>
          </div>
        )}

        {savedJobCards.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {savedJobCards.map(
              ({ savedJob, job }) => (
                <div
                  key={savedJob.id}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">
                        {job.title}
                      </h2>

                      <p className="mt-1 font-medium text-blue-600">
                        {job.company}
                      </p>
                    </div>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      {job.status}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-gray-600">
                    <p>
                      <span className="font-medium">
                        Location:
                      </span>{" "}
                      {job.location}
                    </p>

                    <p>
                      <span className="font-medium">
                        Job Type:
                      </span>{" "}
                      {job.jobType}
                    </p>

                    <p>
                      <span className="font-medium">
                        Salary:
                      </span>{" "}
                      ₹{job.salaryMin.toLocaleString()} - ₹
                      {job.salaryMax.toLocaleString()}
                    </p>

                    <p>
                      <span className="font-medium">
                        Saved on:
                      </span>{" "}
                      {savedJob.savedDate}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      to={`/candidate/jobs/${job.id}`}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                      View Details
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        handleRemove(savedJob.id)
                      }
                      disabled={
                        removingId === savedJob.id
                      }
                      className="rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {removingId === savedJob.id
                        ? "Removing..."
                        : "Remove"}
                    </button>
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

export default SavedJobs;