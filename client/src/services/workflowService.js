import api from "./api";
export const getWorkflows = () => api.get("/api/workflows");
export const getWorkflowById = (id) => api.get(`/api/workflows/${id}`);
export const createWorkflow = (data) => api.post("/api/workflows", data);
export const updateWorkflow = (id, data) => api.put(`/api/workflows/${id}`, data);
export const deleteWorkflow = (id) => api.delete(`/api/workflows/${id}`);
export const activateWorkflow = (id) => api.post(`/api/workflows/${id}/activate`);
export const deactivateWorkflow = (id) => api.post(`/api/workflows/${id}/deactivate`);