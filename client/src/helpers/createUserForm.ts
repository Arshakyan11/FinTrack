import type { NavigateFunction } from "react-router";
import type { AppDispatch } from "../app/store";
import { useAsyncAction } from "../hooks/useAsyncAction";
import type { RegisterUserType } from "../types/formTypes";
import { registerUserThunk } from "../features/api";
import { ROUTES } from "../routes/Route";

const run = useAsyncAction();

export const createUserData = async (
  event: RegisterUserType,
  dispatch: AppDispatch,
  navigate: NavigateFunction,
) => {
  const result = await run({
    action: () => dispatch(registerUserThunk(event)).unwrap(),
    successMessage: () => "User registered successfully",
  });
  if (result !== null) {
    navigate(`/${ROUTES.LOGIN}`);
  }
};
