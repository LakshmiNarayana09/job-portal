import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";
import { useSelector } from "react-redux";

import {
  createJob,
  getJobById,
  updateJob,
} from "../../api/jobApi";

import type {
  JobType,
  JobStatus,
} from "../../types/Job";

import type { RootState } from "../../redux/store";

function CreateJob() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const isEditMode = Boolean(id);

  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  const [formData, setFormData] = useState<{
    title: string;
    company: string;
    location: string;
    jobType: JobType;
    salaryMin: string;
    salaryMax: string;
    description: string;
    requirements: string;
    skills: string;
    status: JobStatus;
  }>({
    title: "",
    company: "",
    location: "",
    jobType: "Full Time",
    salaryMin: "",
    salaryMax: "",
    description: "",
    requirements: "",
    skills: "",
    status: "Open",
  });

  const [loading, setLoading] = useState(
    isEditMode
  );

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEditMode || !id) {
      setLoading(false);
      return;
    }

    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const job = await getJobById(id);

        setFormData({
          title: job.title,
          company: job.company,
          location: job.location,
          jobType: job.jobType,
          salaryMin: String(job.salaryMin),
          salaryMax: String(job.salaryMax),
          description: job.description,

          requirements:
            job.requirements.join("\n"),

          skills:
            job.skills.join(", "),

          status: job.status,
        });
      } catch (error) {
        console.error(
          "Failed to load job:",
          error
        );

        setError(
          "Failed to load job details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id, isEditMode]);


  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");

    if (!user?.id) {
      setError(
        "HR user is not authenticated."
      );
      return;
    }

    const minimumSalary =
      Number(formData.salaryMin);

    const maximumSalary =
      Number(formData.salaryMax);

    if (minimumSalary > maximumSalary) {
      setError(
        "Minimum salary cannot be greater than maximum salary."
      );
      return;
    }

    try {
      setSaving(true);

      const jobData = {
        title: formData.title.trim(),

        company: formData.company.trim(),

        location: formData.location.trim(),

        jobType: formData.jobType,

        salaryMin: minimumSalary,

        salaryMax: maximumSalary,

        description:
          formData.description.trim(),

        requirements:
          formData.requirements
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),

        skills:
          formData.skills
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),

        hrId: user.id,

        status: formData.status,

        postedDate: new Date()
          .toISOString()
          .split("T")[0],
      };


      if (isEditMode && id) {
        await updateJob(id, jobData);

        navigate("/hr/jobs");

        return;
      }

      await createJob(jobData);

      navigate("/hr/jobs");

    } catch (error) {
      console.error(
        isEditMode
          ? "Failed to update job:"
          : "Failed to create job:",
        error
      );

      setError(
        isEditMode
          ? "Failed to update job. Please try again."
          : "Failed to create job. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };


  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
        <div className="mx-auto max-w-5xl rounded-xl bg-white p-10 text-center shadow-sm">
          <p className="text-gray-500">
            Loading job details...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6">

          <button
            type="button"
            onClick={() =>
              navigate("/hr/jobs")
            }
            className="mb-4 text-sm font-medium text-blue-600 hover:underline"
          >
            ← Back to Manage Jobs
          </button>

          <h1 className="text-3xl font-bold text-gray-800">
            {isEditMode
              ? "Edit Job"
              : "Create New Job"}
          </h1>

          <p className="mt-1 text-gray-600">
            {isEditMode
              ? "Update the job posting details."
              : "Post a new job opportunity for candidates."}
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm md:p-8">

          {error && (
            <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <section>
              <h2 className="mb-4 text-xl font-bold text-gray-800">
                Basic Information
              </h2>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Job Title
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. Java Full Stack Developer"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Company
                  </label>

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. ABC Technologies"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Location
                  </label>

                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Bangalore"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Job Type
                  </label>

                  <select
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                  >
                    <option value="Full Time">
                      Full Time
                    </option>

                    <option value="Part Time">
                      Part Time
                    </option>

                    <option value="Contract">
                      Contract
                    </option>

                    <option value="Internship">
                      Internship
                    </option>
                  </select>
                </div>

              </div>
            </section>

            <section className="border-t pt-6">

              <h2 className="mb-4 text-xl font-bold text-gray-800">
                Salary
              </h2>

              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Minimum Salary
                  </label>

                  <input
                    type="number"
                    name="salaryMin"
                    value={formData.salaryMin}
                    onChange={handleChange}
                    placeholder="e.g. 600000"
                    min="0"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Maximum Salary
                  </label>

                  <input
                    type="number"
                    name="salaryMax"
                    value={formData.salaryMax}
                    onChange={handleChange}
                    placeholder="e.g. 1200000"
                    min="0"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                    required
                  />
                </div>

              </div>
            </section>

            <section className="border-t pt-6">

              <h2 className="mb-4 text-xl font-bold text-gray-800">
                Job Description
              </h2>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                placeholder="Enter the job description..."
                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                required
              />

            </section>


            <section className="border-t pt-6">

              <h2 className="mb-2 text-xl font-bold text-gray-800">
                Requirements
              </h2>

              <p className="mb-3 text-sm text-gray-500">
                Enter each requirement on a new line.
              </p>

              <textarea
                name="requirements"
                value={formData.requirements}
                onChange={handleChange}
                rows={5}
                placeholder={`Bachelor's degree in Computer Science
                3+ years of development experience Strong problem solving skills`}
                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                required
              />

            </section>

            <section className="border-t pt-6">

              <h2 className="mb-2 text-xl font-bold text-gray-800">
                Skills
              </h2>

              <p className="mb-3 text-sm text-gray-500">
                Separate skills using commas.
              </p>

              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="React, TypeScript, JavaScript, Git"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                required
              />

            </section>

            <section className="border-t pt-6">

              <h2 className="mb-4 text-xl font-bold text-gray-800">
                Job Status
              </h2>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 md:w-1/2"
              >
                <option value="Open">
                  Open
                </option>

                <option value="Closed">
                  Closed
                </option>
              </select>

            </section>

            <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() =>
                  navigate("/hr/jobs")
                }
                disabled={saving}
                className="rounded-lg border border-gray-300 px-6 py-2.5 font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-blue-600 px-6 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving
                  ? isEditMode
                    ? "Updating Job..."
                    : "Creating Job..."
                  : isEditMode
                    ? "Update Job"
                    : "Create Job"}
              </button>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateJob;