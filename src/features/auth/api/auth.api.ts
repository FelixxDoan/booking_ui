import { axiosClient } from "../../../lib/api/axiosClient";
import type { FormInput } from "../types/auth.types";

export const meApi = async () => {
  const res = await axiosClient.get("/auth/me");
  return res.data;
};

type LoginInput = Pick<FormInput, "email" | "password">;

export const loginApi = async ({ email, password }: LoginInput) => {
  const res = await axiosClient.post("/auth/login", { email, password });
  return res.data;
};

export const registerApi = async ({ email, password, fullName }: FormInput) => {
  const res = await axiosClient.post("/auth/register", { email, password, fullName });
  return res.data;
};
