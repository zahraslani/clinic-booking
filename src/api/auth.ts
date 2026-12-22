import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.255.8:8000/api",
});

export const login = async (mobile: string, password: string) => {
  const res = await api.post("/auth/login", { mobile, password });
  const token = res.data.data.token;
  localStorage.setItem("token", token);
  return res.data.data;
};