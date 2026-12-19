import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginUserService, registerService } from "../services/auth.service";
import type { LoginRecieveData, RegisterUserType } from "../types/formTypes";
import { extractErrorMessage } from "../services/instance";
import type { LoginFullType } from "../forms/loginSchema";

export const registerUserThunk = createAsyncThunk<
  void,
  RegisterUserType,
  { rejectValue: string }
>("registration/registerUserThunk", async (data, { rejectWithValue }) => {
  try {
    return await registerService(data);
  } catch (error: any) {
    return rejectWithValue(
      extractErrorMessage(error, "Invalid input or email already exists"),
    );
  }
});

export const loginUserThunk = createAsyncThunk<
  LoginRecieveData,
  LoginFullType,
  { rejectValue: string }
>("login/loginUserThunk", async (data, { rejectWithValue }) => {
  try {
    const res = await loginUserService(data);
    return res;
  } catch (error) {
    return rejectWithValue(
      extractErrorMessage(error, "Invalid email or password"),
    );
  }
});
