import { apiClient } from "./client";

export function login(credentials: { email: string; password: string }) {
  return apiClient.post("/auth/login", credentials);
}

export function register(data: {
  email: string;
  password: string;
  name: string;
}) {
  return apiClient.post("/auth/register", data);
}
