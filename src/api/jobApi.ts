import axiosInstance from "./axiosInstance";
import type { Job } from "../types/Job";

export const getJobs = async (): Promise<Job[]> => {
  const response = await axiosInstance.get<Job[]>("/jobs");

  return response.data;
};

export const getJobById = async (
  id: string
): Promise<Job> => {
  const response = await axiosInstance.get<Job>(
    `/jobs/${id}`
  );

  return response.data;
};

export const createJob = async (
  job: Omit<Job, "id">
): Promise<Job> => {
  const response = await axiosInstance.post<Job>(
    "/jobs",
    job
  );

  return response.data;
};

export const updateJob = async (
  id: string,
  job: Omit<Job, "id">
): Promise<Job> => {
  const response = await axiosInstance.put<Job>(
    `/jobs/${id}`,
    job
  );

  return response.data;
};