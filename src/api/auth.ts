import api from "./client";

export type RegisterPayload =
  | {
      role: "patient";
      name: string;
      mobile: string;
      password: string;
    }
  | {
      role: "doctor";
      name: string;
      mobile: string;
      password: string;
      specialty: string;
      clinicId?: number;
    };

export const login = async (mobile: string, password: string) => {
  const res = await api.post("/auth/login", { mobile, password });
  const token = res.data.data.token;
  localStorage.setItem("token", token);
  localStorage.setItem("role", res.data.data.user.role);
  return res.data.data;
};

export const register = async (payload: RegisterPayload) => {
  const res = await api.post("/auth/register", payload);
  return res.data.data;
};