import { useEffect } from "react";
import Header from "../components/common/Header";
import Sidebar from "../components/common/Sidebar";
import { Route, Routes } from "react-router-dom";

import { routeItem } from "../routes/Routes";
import { useAppSelector } from "../hook/useAppSelector";
import { RootState } from "../store";
import PageWrapper from "../utils/common/PageWrapper";

import { useJwt } from "react-jwt";
import storage from "../utils/config/localStorage";
import { useAppDispatch } from "../hook/useAppDispatch";
import { setUpdateInfo } from "../store/features/auth";

import { UserInfo } from "../utils/props/Login";

const LabSystem = () => {
  const dispatch = useAppDispatch();
  const { sideBar } = useAppSelector((state: RootState) => state.appState);
  const { decodedToken, isExpired } = useJwt<UserInfo>(
    storage.get("accessToken") ? storage.get("accessToken") : ""
  );

  useEffect(() => {
    if (decodedToken !== null && !isExpired) {
      dispatch(
        setUpdateInfo({
          name: decodedToken.name,
          userid: decodedToken.userid,
          email: decodedToken.email,
          department: decodedToken.department,
          permission: decodedToken.permission,
          showAll: decodedToken.showAll,
        })
      );
    }
  }, [decodedToken, dispatch]);

  return (
    <div className="relative">
      <Header />
      <Sidebar />
      <div
        className={`box-border ${sideBar ? "pt-28 pl-80" : "pt-28 pl-14"} pr-8`}
      >
        <Routes>
          {routeItem.map((item, index) => (
            <Route
              key={index}
              path={item.path}
              element={
                <PageWrapper state={item.path}>{item.element}</PageWrapper>
              }
            />
          ))}
        </Routes>
      </div>
    </div>
  );
};

export default LabSystem;
