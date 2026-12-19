import { createSlice } from "@reduxjs/toolkit";
import type { LoginFullType } from "../../forms/loginSchema";
import type { RootState } from "../../app/store";
import { loginUserThunk } from "../api";

type LoginReducerType = {
  error: null | string;
  isLoading: boolean;
  seenPass: boolean;
  initialValues: LoginFullType;
};

const initialState: LoginReducerType = {
  error: null,
  isLoading: false,
  seenPass: false,
  initialValues: {
    email: "",
    password: "",
  },
};

export const LoginReducer = createSlice({
  name: "login",
  initialState: initialState,
  reducers: {
    seePassword: (state, action) => {
      state.seenPass = action.payload;
    },
    setErrorNull: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loginUserThunk.pending, (state) => {
      state.error = null;
      state.isLoading = true;
    });
    builder.addCase(loginUserThunk.fulfilled, (state, action) => {
      state.isLoading = false;
      state.error = null;
    });
    builder.addCase(loginUserThunk.rejected, (state, action) => {
      state.error = action.payload ?? "Something Went Wrong!!";
      state.isLoading = false;
    });
  },
});

export default LoginReducer.reducer;
export const { seePassword, setErrorNull } = LoginReducer.actions;
export const getAllLoginInfo = (state: RootState) => state.login;
