interface JobFiltersProps {
  search: string;
  location: string;
  jobType: string;
  minSalary: string;
  maxSalary: string;

  onSearchChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onJobTypeChange: (value: string) => void;
  onMinSalaryChange: (value: string) => void;
  onMaxSalaryChange: (value: string) => void;
  onClear: () => void;
}

function JobFilters({
  search,
  location,
  jobType,
  minSalary,
  maxSalary,
  onSearchChange,
  onLocationChange,
  onJobTypeChange,
  onMinSalaryChange,
  onMaxSalaryChange,
  onClear,
}: JobFiltersProps) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        
        <div className="lg:col-span-2">
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Search
          </label>

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Job title or company"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Location
          </label>

          <select
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-blue-500"
          >
            <option value="">All Locations</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Chennai">Chennai</option>
            <option value="Pune">Pune</option>
            <option value="Delhi">Delhi</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Job Type
          </label>

          <select
            value={jobType}
            onChange={(e) => onJobTypeChange(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-blue-500"
          >
            <option value="">All Types</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={onClear}
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 font-semibold text-gray-700 hover:bg-gray-50"
          >
            Clear Filters
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Minimum Salary
          </label>

          <input
            type="number"
            value={minSalary}
            onChange={(e) => onMinSalaryChange(e.target.value)}
            placeholder="e.g. 500000"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Maximum Salary
          </label>

          <input
            type="number"
            value={maxSalary}
            onChange={(e) => onMaxSalaryChange(e.target.value)}
            placeholder="e.g. 1500000"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  );
}

export default JobFilters;