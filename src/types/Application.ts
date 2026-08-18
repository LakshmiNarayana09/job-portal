export type ApplicationStatus =
  | "Applied"
  | "Under Review"
  | "Shortlisted"
  | "Interview"
  | "Selected"
  | "Rejected";

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  appliedDate: string;
  status: ApplicationStatus;
}