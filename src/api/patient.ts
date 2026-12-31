import api from "./client";

export type UpdateAccountPayload = {
  name: string;
  mobile: string;
};

export async function updateMyAccount(payload: UpdateAccountPayload) {
  const res = await api.put("/auth/account", payload);
  return res.data?.data ?? res.data;
}