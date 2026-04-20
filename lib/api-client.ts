import ky from "ky";

const apiClient = ky.create({
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "/api",
  credentials: "include",
});

export const api = {
  get: <T>(path: string) => apiClient.get(path).json<T>(),
  post: <T>(path: string, body?: unknown) =>
    apiClient.post(path, { json: body }).json<T>(),
  put: <T>(path: string, body?: unknown) =>
    apiClient.put(path, { json: body }).json<T>(),
  patch: <T>(path: string, body?: unknown) =>
    apiClient.patch(path, { json: body }).json<T>(),
  delete: <T>(path: string) => apiClient.delete(path).json<T>(),
};
