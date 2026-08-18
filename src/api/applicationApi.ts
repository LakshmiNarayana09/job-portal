import axiosInstance from "./axiosInstance";
import type { Application } from "../types/Application";

export const createApplication = async (
  application: Omit<Application, "id">
): Promise<Application> => {
  const response = await axiosInstance.post<Application>(
    "/applications",
    application
  );

  return response.data;
};

export const getCandidateApplications = async (
  candidateId: string
): Promise<Application[]> => {
  const response = await axiosInstance.get<Application[]>(
    `/applications?candidateId=${candidateId}`
  );

  return response.data;
};

export const getCandidateJobApplication = async (
  candidateId: string,
  jobId: string
): Promise<Application | null> => {
  const response = await axiosInstance.get<Application[]>(
    `/applications?candidateId=${candidateId}&jobId=${jobId}`
  );

  return response.data.length > 0
    ? response.data[0]
    : null;
};