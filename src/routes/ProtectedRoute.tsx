import { useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { useAppDispatch } from "../hook/useAppDispatch";
import { logout } from "../store/features/auth/action";

import storage from "../utils/config/localStorage";
import { Navigate, Outlet, useNavigate } from "react-router-dom";

const ProtectedRoute = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const FIVE_MIN = 1000;
    setInterval(() => {
      const currentDate = new Date();

      if (storage.get("accessToken")) {
        const token = storage.get("accessToken");

        const decodedToken = jwtDecode(token as any);

        if ((decodedToken.exp as any) * 1000 < currentDate.getTime()) {
          dispatch(logout());
          navigate("/login");
        }
      }
    }, FIVE_MIN);
  }, []);

  const token = storage.get("accessToken");

  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
