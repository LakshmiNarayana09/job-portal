import axiosInstance from "./axiosInstance";
import type { User } from "../types/User";

export const getCandidateById = async (
  id: string
): Promise<User> => {
  const response = await axiosInstance.get<User>(
    `/users/${id}`
  );

  return response.data;
};

export const updateCandidateProfile = async (
  id: string,
  user: User
): Promise<User> => {
  const response = await axiosInstance.put<User>(
    `/users/${id}`,
    user
  );

  return response.data;
};