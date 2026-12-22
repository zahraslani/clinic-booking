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

export const createDoctor = async (data: any) => {
  const res = await api.post("/doctors", data);
  return res.data.data;
};

export const updateDoctor = async (id: number, data: any) => {
  const res = await api.put(`/doctors/${id}`, data);
  return res.data.data;
};
