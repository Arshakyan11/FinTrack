import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import { registerUserThunk } from "../api";
import type { RegistrationFullType } from "../../forms/registrationSchema";

export type RegistrationSliceType = {
  isLoading: boolean;
  error: null | string;
  seenPass: boolean;
  initialValues: RegistrationFullType;
};

const initialState: RegistrationSliceType = {
  isLoading: false,
  error: null,
  seenPass: false,
  initialValues: {
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  },
};

export const RegisterSLice = createSlice({
  name: "registration",
  initialState: initialState,
  reducers: {
    setPasswordSeen: (state, action) => {
      state.seenPass = action.payload;
    },
  },
  extraReducers(builder) {
    builder.addCase(registerUserThunk.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(registerUserThunk.fulfilled, (state) => {
      state.isLoading = false;
      state.error = null;
    });
    builder.addCase(registerUserThunk.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload ?? "Something Went Wrong";
    });
  },
});

export default RegisterSLice.reducer;
export const { setPasswordSeen } = RegisterSLice.actions;
export const getAllRegistrationInfo = (state: RootState) => state.registration;
