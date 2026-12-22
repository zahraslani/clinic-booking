import api from "./client";

export const getAppointments = async () => {
  const res = await api.get("/appointments");
  return res.data.data;
};

export const getAppointment = async (id: number) => {
  const res = await api.get(`/appointments/${id}`);
  return res.data.data;
};

export const createAppointment = async (data: any) => {
  const res = await api.post("/appointments", data);
  return res.data.data;
};

export const updateAppointment = async (id: number, data: any) => {
  const res = await api.put(`/appointments/${id}`, data);
  return res.data.data;
};