import { api } from "./client";

export const authApi = {
  login: async (payload) => (await api.post("/auth/login", payload)).data,
  me: async () => (await api.get("/auth/me")).data
};

export const dashboardApi = {
  getSummary: async () => (await api.get("/dashboard/summary")).data,
  getFilters: async () => (await api.get("/dashboard/filters")).data
};

export const recordsApi = {
  list: async (params) => (await api.get("/records", { params })).data,
  create: async (payload) => (await api.post("/records", payload)).data,
  update: async (id, payload) => (await api.patch(`/records/${id}`, payload)).data,
  remove: async (id) => api.delete(`/records/${id}`)
};

export const usersApi = {
  list: async () => (await api.get("/users")).data,
  create: async (payload) => (await api.post("/users", payload)).data,
  update: async (id, payload) => (await api.patch(`/users/${id}`, payload)).data
};
