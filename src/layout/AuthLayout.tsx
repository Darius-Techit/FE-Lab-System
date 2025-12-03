import { Navigate, Outlet } from "react-router";
import storage from "../utils/config/localStorage";

const AuthLayout = () => {
  const token = storage.get("accessToken");

  if (token) {
    return <Navigate to={"/"} replace />;
  }

  return <Outlet />;
};

export default AuthLayout;
