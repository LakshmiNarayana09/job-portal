import { useEffect, useMemo, useState } from "react";

import useJobs from "../../hooks/useJobs";
import JobCard from "../../components/jobs/JobCard";
import JobFilters from "../../components/jobs/JobFilters";
import Pagination from "../../components/common/Pagination";

function Jobs() {
  const { jobs, loading, error } = useJobs();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [minSalary, setMinSalary] = useState("");
  const [maxSalary, setMaxSalary] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const jobsPerPage = 6;

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        !searchValue ||
        job.title.toLowerCase().includes(searchValue) ||
        job.company.toLowerCase().includes(searchValue);

      const matchesLocation =
        !location || job.location === location;

      const matchesJobType =
        !jobType || job.jobType === jobType;

      const matchesMinSalary =
        !minSalary ||
        job.salaryMax >= Number(minSalary);

      const matchesMaxSalary =
        !maxSalary ||
        job.salaryMin <= Number(maxSalary);

      return (
        matchesSearch &&
        matchesLocation &&
        matchesJobType &&
        matchesMinSalary &&
        matchesMaxSalary
      );
    });
  }, [
    jobs,
    search,
    location,
    jobType,
    minSalary,
    maxSalary,
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    location,
    jobType,
    minSalary,
    maxSalary,
  ]);

  const totalPages = Math.ceil(
    filteredJobs.length / jobsPerPage
  );

  const startIndex =
    (currentPage - 1) * jobsPerPage;

  const currentJobs = filteredJobs.slice(
    startIndex,
    startIndex + jobsPerPage
  );

  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setJobType("");
    setMinSalary("");
    setMaxSalary("");
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Find Jobs
          </h1>

          <p className="mt-1 text-gray-600">
            Search and find your next opportunity.
          </p>
        </div>

        <JobFilters
          search={search}
          location={location}
          jobType={jobType}
          minSalary={minSalary}
          maxSalary={maxSalary}
          onSearchChange={setSearch}
          onLocationChange={setLocation}
          onJobTypeChange={setJobType}
          onMinSalaryChange={setMinSalary}
          onMaxSalaryChange={setMaxSalary}
          onClear={clearFilters}
        />

        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {filteredJobs.length} jobs found
          </p>
        </div>

        {loading && (
          <div className="py-12 text-center text-gray-500">
            Loading jobs...
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-lg bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {!loading &&
          !error &&
          currentJobs.length === 0 && (
            <div className="mt-6 rounded-xl bg-white p-12 text-center shadow-sm">
              <h2 className="text-xl font-semibold text-gray-800">
                No jobs found
              </h2>

              <p className="mt-2 text-gray-500">
                Try changing your search or filters.
              </p>
            </div>
          )}

        {!loading && !error && currentJobs.length > 0 && (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {currentJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}

export default Jobs;