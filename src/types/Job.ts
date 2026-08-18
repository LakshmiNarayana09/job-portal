export type JobType =
  | "Full Time"
  | "Part Time"
  | "Contract"
  | "Internship";

export type JobStatus = "Open" | "Closed";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salaryMin: number;
  salaryMax: number;
  jobType: JobType;
  description: string;
  requirements: string[];
  skills: string[];
  hrId: string;
  status: "Open" | "Closed";
  postedDate: string;
}