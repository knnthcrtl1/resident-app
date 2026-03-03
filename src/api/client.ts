import axios from "axios";

export const API_BASE = "http://YOUR_SERVER_IP/api";

// shared axios instance
export const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export async function apiPost<T>(path: string, body: any): Promise<T> {
  const { data } = await apiClient.post<T>(path, body);
  return data;
}

export async function apiGet<T>(path: string): Promise<T> {
  const { data } = await apiClient.get<T>(path);
  return data;
}

// utility to set or clear the authorization header
export function setAuthToken(token: string | null) {
  if (token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common.Authorization;
  }
}
