import { Link } from "react-router-dom";

import type { Job } from "../../types/Job";

interface JobCardProps {
  job: Job;
}

function JobCard({ job }: JobCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">
            {job.title}
          </h2>

          <p className="mt-1 font-medium text-blue-600">
            {job.company}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            job.status === "Open"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {job.status}
        </span>
      </div>

      <div className="mt-4 grid gap-2 text-sm text-gray-600 sm:grid-cols-2">
        <p>
          <span className="font-medium">Location:</span>{" "}
          {job.location}
        </p>

        <p>
          <span className="font-medium">Job Type:</span>{" "}
          {job.jobType}
        </p>

        <p>
          <span className="font-medium">Salary:</span>{" "}
          ₹{job.salaryMin.toLocaleString()} - ₹
          {job.salaryMax.toLocaleString()}
        </p>

        <p>
          <span className="font-medium">Posted:</span>{" "}
          {job.postedDate}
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

      <div className="mt-5">
        <Link
          to={`/candidate/jobs/${job.id}`}
          className="inline-block rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default JobCard;