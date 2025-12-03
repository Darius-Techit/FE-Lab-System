import { useFormik } from "formik";
import { DatePicker } from "antd";
import {
  MdKeyboardArrowRight,
  MdKeyboardArrowDown,
  MdNotificationsActive,
} from "react-icons/md";
import React, { useState, useEffect } from "react";

import {
  CATEGORY_LIST,
  FORM_TYPE,
  HIDE_DESTROY_FILTER,
  MONTH_REGISTER_FILTER,
} from "../../../utils/contanst/SampleBorrowing";
import { RegisterSearchProps } from "../../../utils/props/SampleBorrowing";

import Select from "../../common/Select";
import Input from "../../common/Input";

import CheckBox from "../../common/CheckBox";
import ExcelImage from "../../../assets/images/excel.png";
import Button from "../../common/Button";
import SampleBorrowingApi from "../../../api/SampleBorrowing/SampleBorrowing";
import {
  IRegister,
  IRegisterFilter,
} from "../../../utils/interface/SampleBorrowing";
import RegisterLabConfirmBell from "./RegisterLabConfirmBell";
import { useAppSelector } from "../../../hook/useAppSelector";
import { RootState } from "../../../store";

import { Socket } from "../../../utils/helper/socket";
import { swalWithBootstrapButtons, Toast } from "../../../utils/helper/Toasts";
import ExportExcelApi from "../../../api/ExportExcel/ExportExcel";
import RegisterLabConfirmDestroy from "./RegisterLabConfirmDestroy";

const RegisterSearch = ({
  page,
  setPage,
  setIsLoading,
  activeSort,
  setRegisterList,
  setTotalRegisterList,
  refreshKey,
  setFormType,
  setfilterRegisterList,
}: RegisterSearchProps) => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [isSearch, setIsSearch] = useState<boolean>(true);
  const [isActiveFormType, setisActiveFormType] = useState(FORM_TYPE[0]);

  // LAB CONFIRMATION BELL
  const [totalLabConfirmationBell, setTotalLabConfirmtionBell] =
    useState<number>(0);
  const [modalLabConfirmationBell, setModalLabConfirmationBell] =
    useState<boolean>(false);
  // LAB CONFIRMATION BELL

  // LAB CONFIRMATION DESTROY BEFORE 3 MONTH
  const [totalLabConfirmationDestroy, setTotalLabConfirmtionDestroy] =
    useState<number>(0);
  const [modalLabConfirmationDestroy, setModalLabConfirmationDestroy] =
    useState<boolean>(false);
  // LAB CONFIRMATION DESTROY BEFORE 3 MONTH

  const formik = useFormik({
    initialValues: {
      Category: "",
      Article: "",
      Lab_No: "",
      Cartoon_No: "",
      Estimate_Destroy_Year: "",
      Estimate_Destroy_Month: "",
      Hide_LookSee: true,
      Hide_Transfer: true,
      Hide_Dropped: true,
      Destroy: HIDE_DESTROY_FILTER[0].value,
      Season: "",
      FD_Name: "",
      Test_Type: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const response = await SampleBorrowingApi.getRegisterList(
          1,
          {
            ...data,
            Form_Type: isActiveFormType,
          },
          activeSort
        );

        if (response.status === 201) {
          setIsLoading(false);
          setTotalRegisterList(response.data.total);
          setRegisterList(response.data.data);
          setTotalLabConfirmtionDestroy(response.data.destroy);
          setPage(1);
          setfilterRegisterList({
            ...data,
            Form_Type: isActiveFormType,
          });
          setTotalLabConfirmtionBell(response.data.bell);
        }
      } catch (error: any) {
        Toast.fire({
          icon: "error",
          title: error.response.data.message,
        });
      }
    },
  });

  const fetchRegisterList = async () => {
    setIsLoading(true);

    try {
      const response = await SampleBorrowingApi.getRegisterList(
        page,
        {
          Form_Type: isActiveFormType,
          Category: formik.values.Category,
          Article: formik.values.Article,
          Lab_No: formik.values.Lab_No,
          Cartoon_No: formik.values.Cartoon_No,
          Estimate_Destroy_Year: formik.values.Estimate_Destroy_Year,
          Estimate_Destroy_Month: formik.values.Estimate_Destroy_Month,
          Hide_LookSee: formik.values.Hide_LookSee,
          Hide_Transfer: formik.values.Hide_Transfer,
          Hide_Dropped: formik.values.Hide_Dropped,
          Destroy: formik.values.Destroy,
          Season: formik.values.Season,
          FD_Name: formik.values.FD_Name,
          Test_Type: formik.values.Test_Type,
        },
        activeSort
      );

      if (response.status === 201) {
        setIsLoading(false);
        setTotalLabConfirmtionBell(response.data.bell);
        setTotalRegisterList(response.data.total);
        setTotalLabConfirmtionDestroy(response.data.destroy);
        if (page === 1) {
          setRegisterList(response.data.data);
        } else {
          if (response.data.data.length === 0) {
            setPage(page - 1);
          }

          setRegisterList((prev: IRegister[]) => {
            const existingLabNos = new Set(prev.map((item) => item.Lab_No)); // Create a set of existing Lab_Nos
            const newData = response.data.data.filter(
              (item: IRegister) => !existingLabNos.has(item.Lab_No)
            ); // Filter new data

            // Update existing entries and combine with new data
            const updatedList = prev.map((item) => {
              const foundItem = response.data.data.find(
                (newItem: IRegister) => newItem.Lab_No === item.Lab_No
              );
              return foundItem ? { ...item, ...foundItem } : item; // Update existing item or return as is
            });

            return [...updatedList, ...newData]; // Combine updated entries with new data
          });
        }
      }
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };

  useEffect(() => {
    fetchRegisterList();
  }, [page, isActiveFormType, activeSort, refreshKey]);

  useEffect(() => {
    setPage(1);
  }, [isActiveFormType, activeSort, refreshKey]);

  useEffect(() => {
    setfilterRegisterList({
      Form_Type: isActiveFormType,
      Category: formik.values.Category,
      Article: formik.values.Article,
      Lab_No: formik.values.Lab_No,
      Cartoon_No: formik.values.Cartoon_No,
      Estimate_Destroy_Year: formik.values.Estimate_Destroy_Year,
      Estimate_Destroy_Month: formik.values.Estimate_Destroy_Month,
      Hide_LookSee: formik.values.Hide_LookSee,
      Hide_Transfer: formik.values.Hide_Transfer,
      Hide_Dropped: formik.values.Hide_Dropped,
      Destroy: formik.values.Destroy,
      Season: formik.values.Season,
      FD_Name: formik.values.FD_Name,
      Test_Type: formik.values.Test_Type,
    });
  }, [isActiveFormType]);

  useEffect(() => {
    const handleFetchRegisterList = () => {
      setPage(1);
      fetchRegisterList();
    };

    Socket.on("register-borrow", handleFetchRegisterList);
    Socket.on("confirm-register", handleFetchRegisterList);
    Socket.on("confirm-borrow", handleFetchRegisterList);

    return () => {
      Socket.off("register-borrow", handleFetchRegisterList);
      Socket.off("confirm-register", handleFetchRegisterList);
      Socket.off("confirm-borrow", handleFetchRegisterList);
    };
  }, [isActiveFormType, Socket]);

  // ACTION
  const exportExcelOnlyDestroyRegister = async (item: IRegisterFilter) => {
    try {
      if (item.Destroy !== "Only_Destroy") {
        return swalWithBootstrapButtons.fire({
          title: "Info",
          text: "Please choose 'Only Destroy'",
          icon: "error",
        });
      }

      const response = await ExportExcelApi.getOnlyDestroyRegister(item);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Destroy Report.xls");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };
  // ACTION

  return (
    <React.Fragment>
      <button
        type="button"
        className={
          "flex flex-row items-center text-[#659cf9] text-lg  subpixel-antialiased tracking-wider mb-3"
        }
        onClick={() => setIsSearch((prev: boolean) => !prev)}
      >
        Search
        {isSearch ? (
          <MdKeyboardArrowDown size={23} />
        ) : (
          <MdKeyboardArrowRight size={23} />
        )}
      </button>
      <div
        className={` ${
          isSearch ? "max-h-[1000px] mb-0" : "max-h-0"
        } transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-4 lg:grid-cols-1 md:grid-cols-1 gap-2`}
      >
        <div className="flex flex-row justify-start items-center gap-3">
          <div className="flex flex-row gap-3">
            {FORM_TYPE.map((itemFormType, indexFormType) => (
              <div
                className={`${
                  isActiveFormType === itemFormType
                    ? `bg-[#265fe2] text-white`
                    : `border-2 border-solid border-[#265fe2]/50`
                } flex items-center justify-center font-semibold w-[50px] h-[35px] cursor-pointer transition-all duration-300 ease-in-out`}
                key={`form-test-${indexFormType}`}
                onClick={() => {
                  setisActiveFormType(itemFormType);
                  setFormType(itemFormType);
                }}
              >
                {itemFormType}
              </div>
            ))}
          </div>

          {/* Total Confirmation Bell */}
          {(user.department === import.meta.env.VITE_LAB ||
            user.department === import.meta.env.VITE_IT) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
              <>
                {totalLabConfirmationBell !== 0 && (
                  <div
                    className="flex items-center gap-2 whitespace-nowrap cursor-pointer text-orange-500 animate-bounce"
                    onClick={() =>
                      setModalLabConfirmationBell(!modalLabConfirmationBell)
                    }
                  >
                    <div>
                      <MdNotificationsActive size={38} />
                    </div>
                    <div className="text-[13px]">
                      {totalLabConfirmationBell} Requested!
                    </div>
                  </div>
                )}
              </>
            )}
          {/* Total Confirmation Bell */}
        </div>

        <form
          className="col-span-3 grid grid-cols-7 lg:grid-cols-2 sm:grid-cols-1 gap-2"
          onSubmit={formik.handleSubmit}
        >
          <div>
            <Select
              label={"Category"}
              name="Category"
              options={CATEGORY_LIST}
              value={formik.values.Category}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Article"}
              type="text"
              name="Article"
              value={formik.values.Article}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Lab No"}
              type="text"
              name="Lab_No"
              value={formik.values.Lab_No}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Cartoon Number"}
              type="text"
              name="Cartoon_No"
              value={formik.values.Cartoon_No}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <label className="block whitespace-nowrap font-medium">
              Estimate Destroy (Year)
            </label>
            <DatePicker
              name="Estimate_Destroy_Year"
              picker="year"
              className="w-full h-[39px]"
              onChange={(_, dateString) => {
                formik.setFieldValue("Estimate_Destroy_Year", dateString);
              }}
            />
          </div>
          <div>
            <Select
              label="Estimate Destroy (Month)"
              name="Estimate_Destroy_Month"
              options={MONTH_REGISTER_FILTER}
              value={formik.values.Estimate_Destroy_Month}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Select
              label={"Destroy"}
              options={HIDE_DESTROY_FILTER}
              name="Destroy"
              value={formik.values.Destroy}
              onChange={formik.handleChange}
            />
          </div>
          <div className="col-span-2 lg:col-span-1">
            <div className="grid grid-cols-2 lg:grid-cols-1 justify-around gap-2 mt-2 lg:mt-0">
              <div className="flex flex-row gap-2">
                <CheckBox
                  label={"Hide LookSee"}
                  type="checkbox"
                  name="Hide_LookSee"
                  value={formik.values.Hide_LookSee}
                  onChange={formik.handleChange}
                  classNameLabel={"text-[11px]"}
                />
              </div>
              <div className="flex flex-row gap-2">
                <CheckBox
                  label={"Hide Transfer"}
                  type="checkbox"
                  name="Hide_Transfer"
                  value={formik.values.Hide_Transfer}
                  onChange={formik.handleChange}
                  classNameLabel={"text-[11px]"}
                />
              </div>
              <div className="flex flex-row gap-2">
                <CheckBox
                  label={"Hide Dropped"}
                  type="checkbox"
                  name="Hide_Dropped"
                  value={formik.values.Hide_Dropped}
                  onChange={formik.handleChange}
                  classNameLabel={"text-[11px]"}
                />
              </div>
            </div>
          </div>
          <div>
            <Input
              label={"Season"}
              type="text"
              name="Season"
              value={formik.values.Season}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"FD Name"}
              type="text"
              name="FD_Name"
              value={formik.values.FD_Name}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Test Type"}
              type="text"
              name="Test_Type"
              value={formik.values.Test_Type}
              onChange={formik.handleChange}
            />
          </div>

          <div className="col-span-2 flex flex-row items-center md:items-start gap-2 mt-5 md:mt-0">
            <Button
              label={"Search"}
              type="submit"
              className="text-white bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
            />
            <button
              type="button"
              className="flex flex-row items-center gap-2 text-sm text-center me-2 mb-5"
              onClick={() =>
                exportExcelOnlyDestroyRegister({
                  Form_Type: isActiveFormType,
                  Category: formik.values.Category,
                  Article: formik.values.Article,
                  Lab_No: formik.values.Lab_No,
                  Cartoon_No: formik.values.Cartoon_No,
                  Estimate_Destroy_Year: formik.values.Estimate_Destroy_Year,
                  Estimate_Destroy_Month: formik.values.Estimate_Destroy_Month,
                  Hide_LookSee: formik.values.Hide_LookSee,
                  Hide_Transfer: formik.values.Hide_Transfer,
                  Hide_Dropped: formik.values.Hide_Dropped,
                  Destroy: formik.values.Destroy,
                  Season: formik.values.Season,
                  FD_Name: formik.values.FD_Name,
                  Test_Type: formik.values.Test_Type,
                })
              }
            >
              <img src={ExcelImage} alt="excel" className="w-10" />
              Export Excel (Only Destroy)
            </button>
          </div>
        </form>

        {totalLabConfirmationDestroy !== 0 && (
          <button
            type="button"
            className="animate-bounce whitespace-nowrap cursor-pointer text-red-700 text-[18px]"
            onClick={() =>
              setModalLabConfirmationDestroy(!modalLabConfirmationDestroy)
            }
          >
            There are {totalLabConfirmationDestroy} articles are approaching to
            destroy date!
          </button>
        )}

        {/* REGISTER LAB CONFIRM BELL */}
        <RegisterLabConfirmBell
          modal={modalLabConfirmationBell}
          setModal={setModalLabConfirmationBell}
          filterRegister={{
            Form_Type: isActiveFormType,
            Category: formik.values.Category,
            Article: formik.values.Article,
            Lab_No: formik.values.Lab_No,
            Cartoon_No: formik.values.Cartoon_No,
            Estimate_Destroy_Year: formik.values.Estimate_Destroy_Year,
            Estimate_Destroy_Month: formik.values.Estimate_Destroy_Month,
            Hide_LookSee: formik.values.Hide_LookSee,
            Hide_Transfer: formik.values.Hide_Transfer,
            Hide_Dropped: formik.values.Hide_Dropped,
            Destroy: formik.values.Destroy,
            Season: formik.values.Season,
            FD_Name: formik.values.FD_Name,
            Test_Type: formik.values.Test_Type,
          }}
        />
        {/* REGISTER LAB CONFIRM BELL */}

        {/* LAB CONFIRMATION DESTROY BEFORE 3 MONTH */}
        <RegisterLabConfirmDestroy
          modal={modalLabConfirmationDestroy}
          setModal={setModalLabConfirmationDestroy}
        />
        {/* LAB CONFIRMATION DESTROY BEFORE 3 MONTH */}
      </div>
    </React.Fragment>
  );
};

export default RegisterSearch;
