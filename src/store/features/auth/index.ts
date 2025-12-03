import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { login, logout } from "./action";
import { UserInfo } from "../../../utils/props/Login";
import storage from "../../../utils/config/localStorage";

type initialState = {
  user: UserInfo;
  isLoading: boolean;
  errorMessage?: string;
};

const userInfo: UserInfo = {
  name: "",
  userid: "",
  email: "",
  department: "",
  permission: "",
  showAll: false,
};

const initialState: initialState = {
  user: storage.get("user") ? storage.get("user") : userInfo,
  isLoading: false,
  errorMessage: "",
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthInfo: (state) => {
      state.isLoading = false;
      state.errorMessage = "";
    },
    setUpdateInfo: (state, action) => {
      state.user = action.payload;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<UserInfo>) => {
        state.user = action.payload;
        state.isLoading = false;
      })
      .addCase(login.rejected, (state, action) => {
        // console.log(action.payload);
        state.isLoading = false;
        state.errorMessage = action.payload?.errorMessage;
      })
      .addCase(logout.fulfilled, (state, action: PayloadAction<UserInfo>) => {
        // console.log(action.payload);
        state.user = action.payload;
        state.isLoading = false;
      });
  },
});

// export const { reducer: authReducer } = authSlice;
export const { setAuthInfo, setUpdateInfo } = authSlice.actions;
export default authSlice.reducer;
