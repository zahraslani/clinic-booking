import api from "./client";

export const getClinics = async () => {
  const res = await api.get("/clinics");
  return res.data.data;
};

export const getClinic = async (id: number) => {
  const res = await api.get(`/clinics/${id}`);
  return res.data.data;
};

export const createClinic = async (data: { name: string; address: string }) => {
  const res = await api.post("/clinics", {
    name: data.name,
    address: data.address,
    phone: "02100000000",
    is_active: true,
  });
  return res.data.data;
};

export const updateClinic = async (
  id: number,
  data: { name: string; address: string }
) => {
  const res = await api.put(`/clinics/${id}`, {
    name: data.name,
    address: data.address,
  });
  return res.data.data;
};

export const setClinicActive = async (id: number, isActive: boolean) => {
  const res = await api.patch(`/clinics/${id}/status`, {
    is_active: isActive,
  });
  return res.data.data;
};
