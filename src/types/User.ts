export type Role = "CANDIDATE" | "HR";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  phone?: string;
  location?: string;
  skills?: string[];
  experience?: number;
  resume?: string;
}