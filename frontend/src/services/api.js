
import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://127.0.0.1:8000/api",
  timeout: 180000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getCareers = async () => {
  const response = await api.get("/careers");
  return response.data;
};

export const recommendCareers = async (profile) => {
  const response = await api.post("/recommend", profile);
  return response.data;
};

export const analyzeSkillGap = async (profile) => {
  const response = await api.post("/skill-gap", profile);
  return response.data;
};

export const generateRoadmap = async (profile) => {
  const response = await api.post("/roadmap", profile);
  return response.data;
};

export default api;
