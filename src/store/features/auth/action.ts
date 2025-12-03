import { createAsyncThunk } from "@reduxjs/toolkit";
import AuthApi from "../../../api/Auth/Auth";
import {
  LoginDataProps,
  KnownError,
  UserInfo,
} from "../../../utils/props/Login";
import storage from "../../../utils/config/localStorage";

export const login = createAsyncThunk<
  UserInfo,
  LoginDataProps,
  { rejectValue: KnownError }
>(
  "auth/login",
  async ({ userid, password }: LoginDataProps, { rejectWithValue }) => {
    try {
      let response = await AuthApi.login({
        userid,
        password,
      });

      if (response) {
        storage.set("user", response.data.data.user);
        storage.set("accessToken", response.data.data.token.accessToken);
        storage.set("refreshToken", response.data.data.token.refreshToken);
      }

      return response.data.data.user;
    } catch (error: any) {
      return rejectWithValue({
        message: error.message,
        errorMessage: error.response?.data?.message || "Unknown error",
        code: error.response?.status,
      });
    }
  }
);

export const logout: any = createAsyncThunk<UserInfo, void>(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      localStorage.removeItem("user");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      return { name: "", userid: "", email: "" } as UserInfo;
    } catch (error: any) {
      return rejectWithValue({
        message: error.message,
        errorMessage: error.response?.data?.message || "Unknown error",
        code: error.response?.status,
      });
    }
  }
);
