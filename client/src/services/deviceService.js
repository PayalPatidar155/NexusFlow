import api from "./api";
export const getDevices = () => api.get("/api/devices");
