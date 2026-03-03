import { apiClient } from "./client";

export function fetchPasses() {
  return apiClient.get("/passes");
}

export function createPass(data: any) {
  return apiClient.post("/passes", data);
}
