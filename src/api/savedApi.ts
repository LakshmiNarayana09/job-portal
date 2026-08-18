import axiosInstance from "./axiosInstance";
import type { SavedJob } from "../types/SavedJob";

export const getSavedJobs = async (
  candidateId: string
): Promise<SavedJob[]> => {
  const response = await axiosInstance.get<SavedJob[]>(
    `/savedJobs?candidateId=${candidateId}`
  );

  return response.data;
};

export const saveJob = async (
  savedJob: Omit<SavedJob, "id">
): Promise<SavedJob> => {
  const response = await axiosInstance.post<SavedJob>(
    "/savedJobs",
    savedJob
  );

  return response.data;
};

export const unsaveJob = async (
  id: string
): Promise<void> => {
  await axiosInstance.delete(`/savedJobs/${id}`);
};