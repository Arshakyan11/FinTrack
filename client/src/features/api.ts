import { createAsyncThunk } from "@reduxjs/toolkit";
import { registerService } from "../services/auth.service";
import type { RegisterUserType } from "../types/formTypes";
import { extractErrorMessage } from "../services/instance";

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
