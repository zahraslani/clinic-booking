import api from "./client";

import type { Appointment } from "../types";

function mapAppointment(a: any): Appointment {
  const [noteName, notePhone] = (a.notes ?? "").split(" - ");
  const hasContact = Boolean(noteName && notePhone);

  return {
    id: a.id,
    doctorId: a.doctor_id,
    day: a.appointment_date,
    time: a.start_time.slice(0, 5),
    patientName: hasContact ? noteName : a.patient.name,
    phone: hasContact ? notePhone : a.patient.mobile,
  };
}

export const getAppointments = async (): Promise<Appointment[]> => {
  const res = await api.get("/appointments");
  return res.data.data
    .filter((a: any) => a.status !== "Cancelled")
    .map(mapAppointment);
};

export const getAppointment = async (id: number) => {
  const res = await api.get(`/appointments/${id}`);
  return res.data.data;
};

export const createAppointment = async (data: Appointment) => {
  const res = await api.post("/appointments", {
    slot_id: data.slotId,
    notes: `${data.patientName} - ${data.phone}`,
  });
  return res.data.data;
};

export const cancelAppointment = async (id: number) => {
  const res = await api.patch(`/appointments/${id}/cancel`, {
    reason: "لغو توسط کاربر",
  });
  return res.data.data;
};