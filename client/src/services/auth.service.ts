import type { LoginUserType, RegisterUserType } from "../types/formTypes";
import { apiClient } from "./instance";

export const registerService = async (data: RegisterUserType) => {
  const res = await apiClient.post(
    `${import.meta.env.VITE_BACKEND_LINK}/auth/registration`,
    data,
  );
  return res.data;
};

export const loginUserService = async (data: LoginUserType) => {
  const res = await apiClient.post(
    `${import.meta.env.VITE_BACKEND_LINK}/auth/login`,
    data,
  );
  return res.data;
};
