import type { LoginUserType, RegisterUserType } from "../types/formTypes";
import { apiClient } from "./instance";

export const registerService = async (data: RegisterUserType) => {
  const res = await apiClient.post(
    `${import.meta.env.VITE_BACKEND_LINK}/auth/registration`,
    data,
  );
  return res.data;
};
