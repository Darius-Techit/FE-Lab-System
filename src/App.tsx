import "./App.scss";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import LabSystem from "./layout/LabSystem";
import NotFound from "./pages/NotFound";
import { useEffect } from "react";
import Loading from "./components/common/Loading";
import { RootState } from "./store";
import { useAppSelector } from "./hook/useAppSelector";
import { useAppDispatch } from "./hook/useAppDispatch";
import { setLoadingPage } from "./store/features/appStateSlice";
import HomePage from "./pages/HomePage";
import ProtectedRoute from "./routes/ProtectedRoute";
import AuthLayout from "./layout/AuthLayout";

import { Socket } from "../src/utils/helper/socket";

function App() {
  const dispatch = useAppDispatch();
  const { isLoadingPage } = useAppSelector(
    (state: RootState) => state.appState
  );

  useEffect(() => {
    Socket.connect();

    return () => {
      Socket.disconnect();
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setLoadingPage(false));
    }, 1500);
    return () => clearTimeout(timer);
  }, [isLoadingPage]);

  if (isLoadingPage) {
    return <Loading />;
  }

  return (
    <>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route index path="/" element={<HomePage />} />
          <Route path="/lab-system/*" element={<LabSystem />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
