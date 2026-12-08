import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

export const analyzeCV = async (file: File, jobDescription: string) => {
  const formData = new FormData();
  formData.append("cv", file);
  formData.append("job_description", jobDescription);

  const res = await api.post("/analyze", formData);
  return res.data;
};