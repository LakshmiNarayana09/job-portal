import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "../../redux/store";

import {
  getCandidateById,
  updateCandidateProfile,
} from "../../api/candidateApi";

import { login } from "../../redux/slices/authSlice";

function Profile() {
  const dispatch = useDispatch<AppDispatch>();

  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    skills: "",
    experience: "",
    resume: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        const data = await getCandidateById(user.id);

        setFormData({
          name: data.name ?? "",
          email: data.email ?? "",
          phone: data.phone ?? "",
          location: data.location ?? "",

          skills: data.skills?.join(", ") ?? "",

          experience:
            data.experience !== undefined
              ? String(data.experience)
              : "",

          resume: data.resume ?? "",
        });
      } catch (error) {
        console.error("Failed to load profile:", error);

        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user?.id]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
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

    if (!user?.id) {
      return;
    }

    try {
      setSaving(true);
      setMessage("");
      setError("");

      const updatedUser = {
        ...user,

        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        location: formData.location,

        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),

        experience: formData.experience
          ? Number(formData.experience)
          : undefined,

        resume: formData.resume,
      };

      const savedUser =
        await updateCandidateProfile(
          user.id,
          updatedUser
        );

      dispatch(login(savedUser));

      setMessage(
        "Profile updated successfully."
      );
    } catch (error) {
      console.error(
        "Failed to update profile:",
        error
      );

      setError("Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
        <div className="mx-auto max-w-4xl rounded-xl bg-white p-10 text-center shadow-sm">
          <p className="text-gray-500">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
      <div className="mx-auto max-w-4xl">

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            My Profile
          </h1>

          <p className="mt-1 text-gray-600">
            Manage your candidate profile and
            personal information.
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm md:p-8">

          <div className="mb-8 flex items-center gap-4 border-b pb-6">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
              {formData.name
                ? formData.name
                    .charAt(0)
                    .toUpperCase()
                : "C"}
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {formData.name || "Candidate"}
              </h2>

              <p className="text-sm text-gray-500">
                Candidate
              </p>
            </div>

          </div>

          {message && (
            <div className="mb-5 rounded-lg bg-green-50 p-4 text-sm text-green-700">
              {message}
            </div>
          )}

          {error && (
            <div className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <div>
              <h3 className="mb-4 text-lg font-bold text-gray-800">
                Personal Information
              </h3>

              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Phone
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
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
                  />
                </div>

              </div>
            </div>

            <div className="border-t pt-6">

              <h3 className="mb-4 text-lg font-bold text-gray-800">
                Professional Information
              </h3>

              <div className="space-y-5">

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Skills
                  </label>

                  <textarea
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    rows={3}
                    placeholder="React, TypeScript, JavaScript, Spring Boot"
                    className="w-full resize-none rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                  />

                  <p className="mt-1 text-xs text-gray-500">
                    Separate skills using commas.
                  </p>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Experience
                  </label>

                  <input
                    type="number"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    min="0"
                    placeholder="e.g. 3"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                  />

                  <p className="mt-1 text-xs text-gray-500">
                    Enter experience in years.
                  </p>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Resume
                  </label>

                  <input
                    type="text"
                    name="resume"
                    value={formData.resume}
                    onChange={handleChange}
                    placeholder="e.g. rahul-resume.pdf"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
                  />

                  <p className="mt-1 text-xs text-gray-500">
                    Enter your resume file name or URL.
                  </p>
                </div>

              </div>
            </div>

            <div className="border-t pt-6">

              <h3 className="mb-4 text-lg font-bold text-gray-800">
                Account Information
              </h3>

              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Role
                  </label>

                  <input
                    type="text"
                    value="Candidate"
                    disabled
                    className="w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-2.5 text-gray-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    User ID
                  </label>

                  <input
                    type="text"
                    value={user?.id ?? ""}
                    disabled
                    className="w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-2.5 text-gray-500"
                  />
                </div>

              </div>
            </div>

            <div className="flex justify-end border-t pt-6">

              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-blue-600 px-6 py-2.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : "Save Changes"}
              </button>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;