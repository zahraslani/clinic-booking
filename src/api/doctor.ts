import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.255.8:8000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getDoctors = async () => {
  const res = await api.get("/doctors");
  return res.data.data;
};

export const getDoctor = async (id: number) => {
  const res = await api.get(`/doctors/${id}`);
  return res.data.data;
};

export const createDoctor = async (data: any) => {
  const res = await api.post("/doctors", data);
  return res.data.data;
};

export const updateDoctor = async (id: number, data: any) => {
  const res = await api.put(`/doctors/${id}`, data);
  return res.data.data;
};
