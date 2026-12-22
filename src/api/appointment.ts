import api from "./client";

import type { Appointment } from "../types";

function mapAppointment(a: any): Appointment {
  return {
    id: a.id,
    doctorId: a.doctor_id,
    day: a.appointment_date,
    time: a.start_time.slice(0, 5),
    patientName: a.patient.name,
    phone: a.patient.mobile,
  };
}

export const getAppointments = async (): Promise<Appointment[]> => {
  const res = await api.get("/appointments");
  return res.data.data.map(mapAppointment);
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