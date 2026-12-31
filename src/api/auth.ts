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

export type Session = {
  token: string | null;
  role: string | null;
};

export const login = async (mobile: string, password: string) => {
  const res = await api.post("/auth/login", { mobile, password });
  const data = res.data.data;
  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.user.role);
  localStorage.setItem("userName", data.user.name ?? "");
  localStorage.setItem("userMobile", data.user.mobile ?? mobile);
  return data;
};

export const register = async (payload: RegisterPayload) => {
  const res = await api.post("/auth/register", payload);
  return res.data.data;
};

export async function updateMyAccount(payload: {
  name: string;
  mobile: string;
}) {
  const res = await api.put("/auth/me", payload);
  localStorage.setItem("userName", payload.name);
  localStorage.setItem("userMobile", payload.mobile);
  return res.data?.data;
}

export async function changePassword(payload: {
  currentPassword: string;
  newPassword: string;
}) {
  const res = await api.put("/auth/password", {
    current_password: payload.currentPassword,
    new_password: payload.newPassword,
    new_password_confirmation: payload.newPassword,
  });
  return res.data?.data;
}

export function readSession(): Session {
  return {
    token: localStorage.getItem("token"),
    role: localStorage.getItem("role"),
  };
}

export function clearStoredSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("userName");
  localStorage.removeItem("userMobile");
}

export function getStoredUser(): { name: string; mobile: string } | null {
  const token = localStorage.getItem("token");
  const name = localStorage.getItem("userName");
  const mobile = localStorage.getItem("userMobile");
  if (!token || !name || !mobile) return null;
  return { name, mobile };
}