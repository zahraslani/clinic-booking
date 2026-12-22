import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.255.8:8000/api",
});

export const getClinics = async () => {
  const res = await api.get("/clinics");
  return res.data.data;
};

export const getClinic = async (id: number) => {
  const res = await api.get(`/clinics/${id}`);
  return res.data.data;
};

export const createClinic = async (data: any) => {
  const res = await api.post("/clinics", data);
  return res.data.data;
};

export const updateClinic = async (id: number, data: any) => {
  const res = await api.put(`/clinics/${id}`, data);
  return res.data.data;
};
