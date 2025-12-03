import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type appState = {
  appState: string;
  sideBar: boolean;
  reloadRoute: boolean;
  isLoadingPage: boolean;
};

const initialState: appState = {
  appState: "",
  sideBar: false,
  reloadRoute: true,
  isLoadingPage: true,
};

export const appStateSlice = createSlice({
  name: "appState",
  initialState,
  reducers: {
    setAppState: (state, action: PayloadAction<string>) => {
      state.appState = action.payload;
    },
    setSidebar: (state, action: PayloadAction<boolean>) => {
      state.sideBar = action.payload;
    },
    setReloadRoute: (state, action: PayloadAction<boolean>) => {
      state.reloadRoute = action.payload;
    },
    setLoadingPage: (state, action: PayloadAction<boolean>) => {
      state.isLoadingPage = action.payload;
    },
  },
});

export const { setAppState, setSidebar, setReloadRoute, setLoadingPage } =
  appStateSlice.actions;

export default appStateSlice.reducer;
