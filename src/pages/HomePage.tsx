import { useEffect } from "react";
import { RootState } from "../store";
import { useAppDispatch } from "../hook/useAppDispatch";
import { useAppSelector } from "../hook/useAppSelector";
import Slick from "../components/common/Slick";
import Typography from "../components/common/Typography";
import Loading from "../components/common/Loading";
import { setLoadingPage } from "../store/features/appStateSlice";
import { Link } from "react-router-dom";
import LabSystemApi from "../api/LabSystem/LabSystem";

import Logo from "../assets/images/logo.png";
import TestDeterminationLogo from "../assets/images/test-determination.png";
import IntergrationLogo from "../assets/images/Intergration.png";

import {
  DETERMINATION_MENU,
  INTERGRATION_MENU,
  SLICK_IMAGE,
} from "../utils/contanst/HomePage";

const HomePage = () => {
  const dispatch = useAppDispatch();
  const { isLoadingPage } = useAppSelector(
    (state: RootState) => state.appState
  );

  const autoCreateTestConditionTester = async () => {
    try {
      await LabSystemApi.autoCreateTestConditionTester();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    autoCreateTestConditionTester();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setLoadingPage(false));
    }, 1500);
    return () => clearTimeout(timer);
  }, [dispatch]);

  if (isLoadingPage) {
    return <Loading />;
  }

  return (
    <div className="home_page">
      <h2 className="flex flex-row gap-3 items-center ml-10 mt-5 text-3xl tracking-wider font-semibold text-[#0d0d0d] uppercase">
        <img src={Logo} alt="logo" className="w-[70px] object-cover" />
        <span className="text-[#2057dc] font-bold">Lab</span> System
      </h2>

      <div className="grid grid-cols-4 xl:grid-cols-1 gap-2 box-border mx-10 my-5">
        <div className="col-span-2 w-full bg-[#deebf7] rounded-lg box-border p-5 shadow-lg shadow-blue-500/50">
          <div className="flex flex-row justify-center items-center gap-2 mb-5">
            <img
              src={TestDeterminationLogo}
              alt="test_determination_logo"
              className="w-[60px]"
            />
            <Typography
              name="Test Determination"
              className="text-2xl lg:text-lg sm:text-xl font-bold subpixel-antialiased tracking-wider text-black uppercase"
            />
          </div>
          <div className="grid grid-cols-2 gap-10">
            {DETERMINATION_MENU.map((item, index) => (
              <div className="menu_bar flex flex-col" key={index}>
                <div className="sticky z-50 w-full flex items-center justify-center h-[70px] bg-[#203864] text-center text-lg 2xl:text-[10px] box-border p-3">
                  {item.name}
                </div>
                {item.childrenList.map((itemChild, indexChild) => (
                  <div className="box-border pl-12 mt-4" key={indexChild}>
                    <Link
                      to={itemChild.state}
                      className={`${itemChild.className} w-full flex items-center justify-center h-[70px] bg-[#b4c7e7] text-center text-lg 2xl:text-[10px] box-border p-3 transition-all duration-300 ease-in-out hover:text-[#203864] leading-6 2xl:leading-3`}
                    >
                      {itemChild.name}
                    </Link>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-2">
          <div className="w-full bg-[#deebf7] rounded-lg box-border p-5 shadow-lg shadow-blue-500/50">
            <div className="flex flex-row justify-center items-center gap-2 mb-5">
              <img
                src={IntergrationLogo}
                alt="intergration_logo"
                className="w-[60px]"
              />
              <Typography
                name="Integration"
                className="text-2xl lg:text-lg sm:text-xl font-bold subpixel-antialiased tracking-wider text-black uppercase"
              />
            </div>
            <div className="grid grid-cols-2 xl:grid-cols-2 gap-10">
              {INTERGRATION_MENU.map((item, index) => (
                <div className="menu_bar flex flex-col" key={index}>
                  <div className="sticky z-50 w-full flex items-center justify-center h-[70px] bg-[#203864] text-center text-lg 2xl:text-[10px] box-border p-3">
                    {item.name}
                  </div>
                  {item.childrenList.map((itemChild, indexChild) => (
                    <div
                      className="sticky z-10 box-border pl-12 mt-4"
                      key={indexChild}
                    >
                      <Link
                        to={itemChild.state}
                        className={`${itemChild.className} w-full flex items-center justify-center h-[70px] bg-[#b4c7e7] text-center text-lg 2xl:text-[10px] box-border p-3 transition-all duration-300 ease-in-out hover:text-[#203864] leading-6 2xl:leading-3`}
                      >
                        {itemChild.name}
                      </Link>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-5 xl:grid-cols-1 gap-2 mx-10 my-5">
        <div className="col-span-2">
          <Link
            to={"/lab-system/sample-test-summary"}
            className="rounded-3xl w-full flex items-center justify-center h-[100px] bg-[#203864] text-center text-lg 2xl:text-[10px] box-border p-3"
          >
            SAMPLE TEST SUMMARY
          </Link>
          <div className="grid grid-cols-2 mt-3 gap-2">
            <div className="rounded-xl w-full flex items-center justify-center h-[70px] bg-[#203864] text-center text-lg 2xl:text-[10px] box-border p-3">
              TESTING PROCEDURE
            </div>
            <div className="rounded-xl w-full flex items-center justify-center h-[70px] bg-[#203864] text-center text-lg 2xl:text-[10px] box-border p-3">
              SHORTCUT 2
            </div>
          </div>
        </div>
        <div className="col-span-3 w-full relative">
          <Slick setDot={true} setArrow={true} swipe={true}>
            {SLICK_IMAGE.map((itemSlick, index) => (
              <div key={index}>
                <img
                  src={itemSlick.image}
                  className="w-full object-cover"
                  alt={itemSlick.name}
                />
              </div>
            ))}
          </Slick>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
