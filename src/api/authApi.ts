import axiosInstance from "./axiosInstance";
import type { User } from "../types/User";

export const loginUser = async (
  email: string,
  password: string
): Promise<User | null> => {
  const response = await axiosInstance.get<User[]>("/users", {
    params: {
      email,
      password,
    },
  });

  return response.data.length > 0
    ? response.data[0]
    : null;
};

export const registerUser = async (
  user: Omit<User, "id">
): Promise<User> => {
  const existingUsers =
    await axiosInstance.get<User[]>("/users", {
      params: {
        email: user.email,
      },
    });

  if (existingUsers.data.length > 0) {
    throw new Error("EMAIL_ALREADY_EXISTS");
  }

  const response = await axiosInstance.post<User>(
    "/users",
    user
  );

  return response.data;
};