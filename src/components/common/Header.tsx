import { FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import { IoIosArrowForward, IoIosArrowDown } from "react-icons/io";
import { IoNotificationsSharp } from "react-icons/io5";

import { HiMiniBars3BottomLeft } from "react-icons/hi2";

import { useEffect, useRef, useState } from "react";
import { DropdownListProps } from "../../utils/props/components/DropdownList";
import { IoIosLogOut } from "react-icons/io";
import { useAppSelector } from "../../hook/useAppSelector";
import { RootState } from "../../store";
import { useAppDispatch } from "../../hook/useAppDispatch";
import {
  setLoadingPage,
  setReloadRoute,
  setSidebar,
} from "../../store/features/appStateSlice";
import { logout } from "../../store/features/auth/action";
import Languages from "./Languages";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { reloadRoute, sideBar } = useAppSelector(
    (state: RootState) => state.appState
  );
  const { user } = useAppSelector((state: RootState) => state.authState);
  const dropDownRefUserInfo = useRef<HTMLDivElement>(null);
  const [openDropDownUserInfo, setOpenDropDownUserInfo] = useState(false);
  const [progress, setProgress] = useState(0);

  const [openSideBar, setOpenSideBar] = useState(sideBar);

  const getReload = () => {
    const interval = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 100) {
          clearInterval(interval);
          return 0;
        }
        return prevProgress + 3;
      });
    }, 50);
  };

  useEffect(() => {
    if (reloadRoute) {
      getReload();
      dispatch(setReloadRoute(false));
    }
  }, []);

  const handleLogout = () => {
    dispatch(setReloadRoute(false));
    dispatch(logout());
    dispatch(setLoadingPage(true));
    navigate("/");
  };

  const InfoUser: DropdownListProps[] = [
    {
      displayText: "Logout",
      icon: <IoIosLogOut size={23} />,
      onClick: handleLogout,
      state: "logout",
    },
  ];

  const onDropDownUserInfo = () => {
    setOpenDropDownUserInfo(!openDropDownUserInfo);
  };

  const onOpenSideBar = () => {
    setOpenSideBar(!openSideBar);
    dispatch(setSidebar(!openSideBar));
  };

  useEffect(() => {
    const clickOutsideContentUserInfo = (e: any) => {
      if (
        dropDownRefUserInfo.current &&
        !dropDownRefUserInfo.current.contains(e.target)
      ) {
        setOpenDropDownUserInfo(false);
      }
    };

    document.addEventListener("mousedown", clickOutsideContentUserInfo);

    return () => {
      document.removeEventListener("mousedown", clickOutsideContentUserInfo);
    };
  }, []);

  return (
    <>
      <div
        className="fixed h-[82px] bg-[#4a4543] -z-5"
        style={{
          width: `${progress}%`,
          transition: "width 0.1s ease-in-out",
        }}
      ></div>

      <div
        className={`${
          openSideBar ? `pl-80 md:pl-0` : `pl-12 md:pl-10`
        } z-10 md:pl-0 fixed pr-7 transition-all duration-300 ease-in-out flex top-0 w-full h-20 bg-white dark:bg-[#21283e] dark:text-white shadow-indigo-500/40 items-center justify-between`}
      >
        <div className="text-2xl text-[#4a4543] font-bold tracking-wider">
          <HiMiniBars3BottomLeft
            size={30}
            style={{ cursor: "pointer" }}
            onClick={onOpenSideBar}
          />
        </div>
        <div className="relative flex flex-row items-center gap-3 cursor-pointer">
          <Languages />
          <div className="relative">
            <IoNotificationsSharp size={23} />
            <div className="absolute inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 border-2 border-white rounded-full -top-2 -end-2 dark:border-gray-900">
              0
            </div>
          </div>
          <div
            className="flex gap-3 text-base items-center cursor-pointer"
            onClick={onDropDownUserInfo}
            ref={dropDownRefUserInfo}
          >
            <FaUser /> <div>{user.userid}</div> <div>-</div>{" "}
            <div>{user.name}</div>
            {openDropDownUserInfo ? <IoIosArrowDown /> : <IoIosArrowForward />}
          </div>

          <div
            className={`${
              openDropDownUserInfo
                ? "max-h-[1000px] px-5 py-5"
                : "max-h-0 px-5 py-0"
            } bg-white dark:bg-[#21283e] box-border rounded shadow-md min-w-32
                transition-all duration-500 ease-in-out overflow-hidden absolute top-16 -right-3 flex flex-col gap-3 z-6`}
          >
            {InfoUser.map((item, index) => (
              <div
                className={`flex items-center justify-start gap-2 transition-all duration-500 hover:text-[#edf2f6] cursor-pointer whitespace-nowrap`}
                key={index}
                onClick={item.onClick}
              >
                <div>{item.icon}</div>
                <div>{item.displayText}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
