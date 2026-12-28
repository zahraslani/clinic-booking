import api from "./client";

export const login = async (mobile: string, password: string) => {
  const res = await api.post("/auth/login", { mobile, password });
  const token = res.data.data.token;
  localStorage.setItem("token", token);
  localStorage.setItem("role", res.data.data.user.role);
  return res.data.data;
};