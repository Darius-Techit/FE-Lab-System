import { useEffect, useState } from "react";
import { ISidebarChild } from "../../utils/props/components/Sidebar";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
import { useAppDispatch } from "../../hook/useAppDispatch";
import { setReloadRoute } from "../../store/features/appStateSlice";
import { RootState } from "../../store";
import { useAppSelector } from "../../hook/useAppSelector";

import { Link } from "react-router-dom";
import { SIDEBAR } from "../../utils/contanst/Sidebar";

interface SidebarProps {
  item: ISidebarChild;
  appState?: string;
}

const SidebarItem = ({ item, appState }: SidebarProps) => {
  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState<any>();

  const { user } = useAppSelector((state: RootState) => state.authState);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const onReloadRoute = (item: boolean) => {
    dispatch(setReloadRoute(item));
  };

  useEffect(() => {
    setIsActive(appState?.split("/"));
  }, [appState]);

  return (
    <div>
      <div
        className="relative"
        onClick={item.subItems ? toggleDropdown : undefined}
      >
        {item.isReload ? (
          <>
            {item.checkPermission ? (
              <>
                {item.permission &&
                  item.permission.map(
                    (itemPermission, index) =>
                      itemPermission.permissionID === user.permission && (
                        <Link
                          className={`flex flex-row text-base cursor-pointer px-2 py-3 hover:bg-[#659cf9]/40 hover:text-[#3b7bf3] rounded-lg transition-all duration-600 ease-in-out ${
                            isActive?.includes(item.state) && "text-[#63a3fd]"
                          }`}
                          onClick={
                            item.isReload
                              ? () => onReloadRoute(item.isReload as any)
                              : undefined
                          }
                          to={`${item.path}`}
                          key={index}
                        >
                          <div className="flex flex-row gap-3 items-center whitespace-nowrap">
                            {item.icon} {item.label}
                          </div>
                        </Link>
                      )
                  )}
              </>
            ) : (
              <>
                <Link
                  className={`flex flex-row text-base cursor-pointer px-2 py-3 hover:bg-[#659cf9]/40 hover:text-[#3b7bf3] rounded-lg transition-all duration-600 ease-in-out ${
                    isActive?.includes(item.state) && "text-[#63a3fd]"
                  }`}
                  onClick={
                    item.isReload
                      ? () => onReloadRoute(item.isReload as any)
                      : undefined
                  }
                  to={`${item.path}`}
                >
                  <div className="flex flex-row gap-3 items-center whitespace-nowrap">
                    {item.icon} {item.label}
                  </div>
                </Link>
              </>
            )}
          </>
        ) : (
          <div
            className={`flex flex-row items-center justify-between text-base cursor-pointer px-2 py-3 hover:bg-[#659cf9]/40 hover:text-[#3b7bf3] rounded-lg transition-all duration-600 ease-in-out ${
              isActive?.includes(item.state) && "text-[#63a3fd]"
            }`}
          >
            <div className="flex flex-row gap-3 items-center whitespace-nowrap">
              {item.icon} {item.label}
            </div>
            {item.subItems && isOpen ? (
              <IoIosArrowDown />
            ) : item.subItems ? (
              <IoIosArrowForward />
            ) : (
              ""
            )}
          </div>
        )}
      </div>

      <div
        className={`pl-4 duration-300 ease-in-out overflow-hidden ${
          item.subItems && isOpen ? "max-h-[1000px]" : "max-h-0"
        }`}
      >
        {item.subItems &&
          item.subItems.map((subItem, index) => (
            <SidebarItem key={index} item={subItem} appState={appState} />
          ))}
      </div>
    </div>
  );
};

const Sidebar = () => {
  const { user } = useAppSelector((state: RootState) => state.authState);
  const { appState, sideBar } = useAppSelector(
    (state: RootState) => state.appState
  );

  return (
    <div
      className={`${
        sideBar
          ? "w-72 max-w-72 md:w-full md:max-w-full"
          : "w-0 max-w-28 md:w-[0px] md:max-w-[0px]"
      } h-full fixed bg-white transition-all duration-300 ease-in-out z-10 overflow-y-auto`}
    >
      {sideBar && (
        <>
          <Link to={"/"}>
            <div className="w-full h-20 flex justify-center items-center text-white bg-gradient-to-r from-[#3b7bf3] to-[#1e55db] dark:bg-[#21283e] dark:text-white text-center text-3xl  whitespace-nowrap tracking-wider cursor-pointer">
              Lab System
            </div>
          </Link>
          <div className="relative box-border mt-5 px-7">
            {SIDEBAR.map((item, index) => (
              <div className="mt-2" key={index}>
                {item.checkPermission ? (
                  <>
                    {item.permission &&
                      item.permission.map(
                        (itemPermission, index) =>
                          itemPermission.permissionID === user.permission && (
                            <div key={index}>
                              <div className="font-black">{item.name}</div>
                              {item.moduleChild.map(
                                (moduleChildItem, indexModuleChildItem) => (
                                  <SidebarItem
                                    key={indexModuleChildItem}
                                    item={moduleChildItem}
                                    appState={appState}
                                  />
                                )
                              )}
                            </div>
                          )
                      )}
                  </>
                ) : (
                  <>
                    <div className="font-black">{item.name}</div>
                    {item.moduleChild.map(
                      (moduleChildItem, indexModuleChildItem) => (
                        <SidebarItem
                          key={indexModuleChildItem}
                          item={moduleChildItem}
                          appState={appState}
                        />
                      )
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Sidebar;
