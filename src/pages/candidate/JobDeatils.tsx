import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

import type { Job } from "../../types/Job";
import type { RootState } from "../../redux/store";

import { getJobById } from "../../api/jobApi";

import {
  createApplication,
  getCandidateJobApplication,
} from "../../api/applicationApi";

import {
  getSavedJobs,
  saveJob,
  unsaveJob,
} from "../../api/savedApi";

function JobDetails() {
  const { id } = useParams<{ id: string }>();

  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  const [job, setJob] = useState<Job | null>(null);

  const [loading, setLoading] = useState(true);

  const [applied, setApplied] = useState(false);

  const [saved, setSaved] = useState(false);

  const [savedJobId, setSavedJobId] = useState<string | null>(null);

  const [actionLoading, setActionLoading] = useState(false);

  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      if (!id) {
        return;
      }

      try {
        setLoading(true);
        setMessage("");
        const data = await getJobById(id);
        setJob(data);
      } catch (error) {
        setMessage("Failed to load job details.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  useEffect(() => {
    const checkCandidateActions = async () => {
      if (!id || !user?.id) {
        return;
      }

      try {

        const existingApplication =
          await getCandidateJobApplication(
            user.id,
            id
          );

        if (existingApplication) {
          setApplied(true);
        } else {
          setApplied(false);
        }

        const savedJobs = await getSavedJobs(user.id);

        const existingSavedJob = savedJobs.find(
          (item) => item.jobId === id
        );

        if (existingSavedJob) {
          setSaved(true);
          setSavedJobId(existingSavedJob.id);
        } else {
          setSaved(false);
          setSavedJobId(null);
        }
      } catch (error) {
        console.error(
          "Failed to check candidate actions:",
          error
        );
      }
    };

    checkCandidateActions();
  }, [id, user?.id]);


  const handleApply = async () => {

    if (!job) {
      console.log("❌ Job not available");
      return;
    }

    if (!user?.id) {
      console.log("❌ User not available");
      return;
    }

    if (applied) {
      console.log("⚠️ Already applied");
      return;
    }

    if (actionLoading) {
      console.log("⚠️ Action already in progress");
      return;
    }

    if (job.status === "Closed") {
      setMessage("This job is closed.");
      return;
    }

    try {
      setActionLoading(true);
      setMessage("");

      console.log("🔍 Checking existing application...");

      const existingApplication =
        await getCandidateJobApplication(
          user.id,
          job.id
        );

      console.log(
        "🔍 Existing application:",
        existingApplication
      );

      if (existingApplication) {
        setApplied(true);

        setMessage(
          "You have already applied for this job."
        );

        return;
      }


      console.log("📤 Creating application...");

      const newApplication = await createApplication({
        jobId: job.id,
        candidateId: user.id,
        appliedDate: new Date()
          .toISOString()
          .split("T")[0],
        status: "Applied",
      });

      console.log(
        "✅ Application created:",
        newApplication
      );

      setApplied(true);

      setMessage(
        "Application submitted successfully."
      );
    } catch (error) {
      console.error(
        "❌ Failed to apply:",
        error
      );

      setMessage(
        "Failed to submit application."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleSave = async () => {
    console.log("🟡 SAVE BUTTON CLICKED");

    if (!job) {
      console.log("❌ Job not available");
      return;
    }

    if (!user?.id) {
      console.log("❌ User not available");
      return;
    }

    if (actionLoading) {
      console.log("⚠️ Action already in progress");
      return;
    }

    try {
      setActionLoading(true);
      setMessage("");

      if (saved && savedJobId) {
        console.log(
          "🗑️ Removing saved job:",
          savedJobId
        );

        await unsaveJob(savedJobId);

        setSaved(false);
        setSavedJobId(null);

        setMessage(
          "Job removed from saved jobs."
        );

        return;
      }

      console.log("🔍 Checking existing saved jobs...");

      const savedJobs = await getSavedJobs(user.id);

      const existingSavedJob = savedJobs.find(
        (item) => item.jobId === job.id
      );

      console.log(
        "🔍 Existing saved job:",
        existingSavedJob
      );

      if (existingSavedJob) {
        setSaved(true);
        setSavedJobId(existingSavedJob.id);

        setMessage(
          "Job is already saved."
        );

        return;
      }


      const newSavedJob = await saveJob({
        jobId: job.id,
        candidateId: user.id,
        savedDate: new Date()
          .toISOString()
          .split("T")[0],
      });


      setSaved(true);

      setSavedJobId(newSavedJob.id);

      setMessage(
        "Job saved successfully."
      );
    } catch (error) {
      console.error(
        "❌ Failed to save job:",
        error
      );

      setMessage(
        "Failed to update saved job."
      );
    } finally {
      setActionLoading(false);
    }
  };


  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="mx-auto max-w-5xl rounded-xl bg-white p-8 text-center shadow-sm">
          <p className="text-gray-600">
            Loading job details...
          </p>
        </div>
      </div>
    );
  }


  if (!job) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="mx-auto max-w-5xl rounded-xl bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800">
            Job not found
          </h2>

          <Link
            to="/candidate/jobs"
            className="mt-4 inline-block text-blue-600 hover:underline"
          >
            ← Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
      <div className="mx-auto max-w-5xl">

        <Link
          to="/candidate/jobs"
          className="mb-5 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to Jobs
        </Link>

        <div className="rounded-xl bg-white p-6 shadow-sm md:p-8">

          <div className="flex flex-col justify-between gap-6 md:flex-row">

            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                {job.title}
              </h1>

              <p className="mt-2 text-lg font-semibold text-blue-600">
                {job.company}
              </p>

              <div className="mt-4 flex flex-wrap gap-3 text-sm text-gray-600">

                <span className="rounded-md bg-gray-100 px-3 py-1.5">
                  📍 {job.location}
                </span>

                <span className="rounded-md bg-gray-100 px-3 py-1.5">
                  💼 {job.jobType}
                </span>

                <span className="rounded-md bg-gray-100 px-3 py-1.5">
                  💰 ₹{job.salaryMin.toLocaleString()} - ₹
                  {job.salaryMax.toLocaleString()}
                </span>

                <span
                  className={`rounded-md px-3 py-1.5 font-medium ${
                    job.status === "Open"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {job.status}
                </span>
              </div>
            </div>


            <div className="flex flex-wrap gap-3">

              <button
                type="button"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();

                  handleSave();
                }}
                disabled={actionLoading}
                className={`rounded-lg border px-5 py-2.5 font-semibold transition ${
                  saved
                    ? "border-yellow-500 bg-yellow-50 text-yellow-700"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                } disabled:cursor-not-allowed disabled:opacity-60`}
              >
                {actionLoading
                  ? "Please wait..."
                  : saved
                  ? "★ Saved"
                  : "☆ Save Job"}
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();

                  handleApply();
                }}
                disabled={
                  applied ||
                  actionLoading ||
                  job.status === "Closed"
                }
                className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                {applied
                  ? "✓ Applied"
                  : job.status === "Closed"
                  ? "Closed"
                  : actionLoading
                  ? "Applying..."
                  : "Apply Now"}
              </button>
            </div>
          </div>

          {message && (
            <div className="mt-6 rounded-lg bg-blue-50 p-4 text-sm font-medium text-blue-700">
              {message}
            </div>
          )}


          <section className="mt-8">
            <h2 className="text-xl font-bold text-gray-800">
              Job Description
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              {job.description}
            </p>
          </section>


          <section className="mt-8">
            <h2 className="text-xl font-bold text-gray-800">
              Requirements
            </h2>

            <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-600">
              {job.requirements.map(
                (requirement, index) => (
                  <li key={`${requirement}-${index}`}>
                    {requirement}
                  </li>
                )
              )}
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-gray-800">
              Skills
            </h2>

            <div className="mt-3 flex flex-wrap gap-2">
              {job.skills.map(
                (skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="rounded-md bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </section>


          <div className="mt-8 border-t pt-5 text-sm text-gray-500">
            Posted on {job.postedDate}
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobDetails;