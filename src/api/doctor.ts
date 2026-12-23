import api from "./client";

import type { Doctor } from "../types";

function mapDoctor(d: any): Doctor {
  return {
    id: d.id,
    clinicId: d.clinic_id,
    code: d.medical_license_number,
    name: d.name,
    specialty: d.specialty,
    schedule: [],
  };
}

export const getDoctors = async (): Promise<Doctor[]> => {
  const res = await api.get("/doctors");
  return res.data.data.map(mapDoctor);
};

export const getDoctor = async (id: number) => {
  const res = await api.get(`/doctors/${id}`);
  return res.data.data;
};

const randomMobile = () =>
  "0912" + Math.floor(1000000 + Math.random() * 9000000);

export const createDoctor = async (data: Doctor) => {
  const res = await api.post("/doctors", {
    name: data.name,
    mobile: randomMobile(),
    password: import.meta.env.VITE_DOCTOR_PASSWORD,
    clinic_id: data.clinicId,
    specialty: data.specialty,
    medical_license_number: data.code,
    biography: data.specialty,
    work_experience: "ثبت نشده",
  });
  return res.data.data;
};

export const updateDoctor = async (id: number, data: Doctor) => {
  const res = await api.put(`/doctors/${id}`, {
    name: data.name,
    specialty: data.specialty,
    medical_license_number: data.code,
    clinic_id: data.clinicId,
  });
  return res.data.data;
};

export const setDoctorActive = async (id: number, isActive: boolean) => {
  const res = await api.patch(`/doctors/${id}/status`, {
    is_active: isActive,
  });
  return res.data.data;
};

export type Slot = {
  id: number;
  slot_date: string;
  start_time: string;
  end_time: string;
  status: string;
};

export const getAvailableSlots = async (doctorId: number): Promise<Slot[]> => {
  const res = await api.get(`/doctors/${doctorId}/available-slots`);
  return res.data.data.slots;
};