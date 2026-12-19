import type { NavigateFunction } from "react-router";
import type { AppDispatch } from "../app/store";
import { useAsyncAction } from "../hooks/useAsyncAction";
import type { LoginUserType, RegisterUserType } from "../types/formTypes";
import { loginUserThunk, registerUserThunk } from "../features/api";
import { ROUTES } from "../routes/Route";
import { notifyForSMth } from "./notifyUser";

const run = useAsyncAction();

export const createUserData = async (
  event: RegisterUserType,
  dispatch: AppDispatch,
  navigate: NavigateFunction,
) => {
  const result = await run({
    action: () => dispatch(registerUserThunk(event)).unwrap(),
    successMessage: () => "Your account has been created successfully!",
  });
  if (result !== null) {
    navigate(`/${ROUTES.LOGIN}`);
  }
};

export const loginUserData = async (
  event: LoginUserType,
  dispatch: AppDispatch,
  navigate: NavigateFunction,
) => {
  const result = await dispatch(loginUserThunk(event)).unwrap();
  if (result) {
    notifyForSMth("Welcome back!");
    navigate(`/${ROUTES.DASHBOARD}`);
  }
};
