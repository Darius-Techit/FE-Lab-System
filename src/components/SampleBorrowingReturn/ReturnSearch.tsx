import React, { useEffect, useState } from "react";
import {
  MdKeyboardArrowDown,
  MdKeyboardArrowRight,
  MdNotificationsActive,
} from "react-icons/md";
import {
  CATEGORY_LIST,
  FORM_TYPE,
  STAGE_LIST,
} from "../../utils/contanst/SampleBorrowingReturn";
import { useAppSelector } from "../../hook/useAppSelector";
import { RootState } from "../../store";
import { useFormik } from "formik";
import Select from "../common/Select";
import Input from "../common/Input";
import CheckBox from "../common/CheckBox";
import Button from "../common/Button";
import { DatePicker } from "antd";
import { ReturnSearchProps } from "../../utils/props/SampleBorrowingReturn";
import { IReturn } from "../../utils/interface/SampleBorrowingReturn";
import { ConvertDate } from "../../utils/helper/convert";
import SampleBorrowingReturnApi from "../../api/SampleBorrowingReturn/SampleBorrowingReturn";
import { Toast } from "../../utils/helper/Toasts";
import ReturnLabConfirmBell from "./ReturnLabConfirmBell";
import { Socket } from "../../utils/helper/socket";

const ReturnSearch = ({
  page,
  setPage,
  setIsLoading,
  activeSort,
  setReturnList,
  refreshKey,
}: ReturnSearchProps) => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [isSearch, setIsSearch] = useState<boolean>(true);
  const [isActiveFormType, setIsActiveFormType] = useState(FORM_TYPE[0]);

  const [isActiveStage, setIsActiveStage] = useState(STAGE_LIST);

  // LAB CONFIRMATION BELL
  const [totalLabConfirmationBell, setTotalLabConfirmtionBell] =
    useState<number>(0);
  const [modalLabConfirmationBell, setModalLabConfirmationBell] =
    useState<boolean>(false);
  // LAB CONFIRMATION BELL

  const formik = useFormik({
    initialValues: {
      Category: "",
      Article: "",
      Lab_No: "",
      Date_Return_From: "",
      Date_Return_To: "",
      Hide_LookSee: true,
      Hide_Transfer: true,
      Hide_Dropped: true,
      Return_Status: false,
      Season: "",
      FD_Name: "",
      Test_Type: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const response = await SampleBorrowingReturnApi.getRegisterReturnList(
          1,
          { ...data, Form_Type: isActiveFormType, Stage: isActiveStage },
          activeSort
        );

        if (response.status === 201) {
          const dataCustom = response.data.data.map((itemReturn: IReturn) => {
            return {
              ...itemReturn,
              BR_Date: ConvertDate(itemReturn.BR_Date),
              Booking_Date: ConvertDate(itemReturn.Booking_Date),
              Lab_Receive_Date: ConvertDate(itemReturn.Lab_Receive_Date),
              Return_Dated: ConvertDate(itemReturn.Return_Dated),
            };
          });

          setIsLoading(false);
          setTotalLabConfirmtionBell(response.data.bell);
          setReturnList(dataCustom);
          setPage(1);
        }
      } catch (error: any) {
        Toast.fire({
          icon: "error",
          title: error.response.data.message,
        });
      }
    },
  });

  const fetchReturnList = async () => {
    setIsLoading(true);

    try {
      const formType = isActiveFormType;

      const response = await SampleBorrowingReturnApi.getRegisterReturnList(
        page,
        {
          Category: formik.values.Category,
          Article: formik.values.Article,
          Lab_No: formik.values.Lab_No,
          Date_Return_From: formik.values.Date_Return_From,
          Date_Return_To: formik.values.Date_Return_To,
          Hide_LookSee: formik.values.Hide_LookSee,
          Hide_Transfer: formik.values.Hide_Transfer,
          Hide_Dropped: formik.values.Hide_Dropped,
          Season: formik.values.Season,
          FD_Name: formik.values.FD_Name,
          Test_Type: formik.values.Test_Type,
          Form_Type: formType,
          Stage: isActiveStage,
        },
        activeSort
      );

      if (response.status === 201) {
        setIsLoading(false);
        setTotalLabConfirmtionBell(response.data.bell);
        if (page === 1) {
          const dataCustom = response.data.data.map((itemReturn: IReturn) => {
            return {
              ...itemReturn,
              BR_Date: ConvertDate(itemReturn.BR_Date),
              Booking_Date: ConvertDate(itemReturn.Booking_Date),
              Lab_Receive_Date: ConvertDate(itemReturn.Lab_Receive_Date),
              Return_Dated: ConvertDate(itemReturn.Return_Dated),
            };
          });

          setReturnList(dataCustom);
        } else {
          if (response.data.data.length === 0) {
            setPage(page - 1);
          }

          const dataCustom = response.data.data.map((itemReturn: IReturn) => {
            return {
              ...itemReturn,
              BR_Date: ConvertDate(itemReturn.BR_Date),
              Booking_Date: ConvertDate(itemReturn.Booking_Date),
              Lab_Receive_Date: ConvertDate(itemReturn.Lab_Receive_Date),
            };
          });

          setReturnList((prev: IReturn[]) => {
            const existingLabNos = new Set(prev.map((item) => item.Lab_No)); // Create a set of existing Lab_Nos
            const newData = dataCustom.filter(
              (item: IReturn) => !existingLabNos.has(item.Lab_No)
            ); // Filter new data

            // Update existing entries and combine with new data
            const updatedList = prev.map((item) => {
              const foundItem = dataCustom.find(
                (newItem: IReturn) => newItem.Lab_No === item.Lab_No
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
    fetchReturnList();
  }, [page, isActiveFormType, activeSort, refreshKey]);

  useEffect(() => {
    setPage(1);
  }, [isActiveFormType, activeSort, refreshKey]);

  useEffect(() => {
    const handleFetchReturnList = () => {
      setPage(1);
      fetchReturnList();
    };

    Socket.on("confirm-return", handleFetchReturnList);

    return () => {
      Socket.off("confirm-return", handleFetchReturnList);
    };
  }, [isActiveFormType, Socket]);

  // ACTION
  const onChangeStage = (
    e: React.ChangeEvent<HTMLInputElement>,
    stage: string
  ) => {
    const checked = e.target.checked;

    setIsActiveStage((prev: any) =>
      prev.map((itemStage: any) =>
        itemStage.name === stage
          ? { ...itemStage, checked: checked }
          : itemStage
      )
    );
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
        className={`${
          isSearch ? "max-h-[1000px] mb-0" : "max-h-0"
        } transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-4 gap-2`}
      >
        <div className="flex flex-row justify-start items-center gap-3">
          <div className="flex flex-col gap-3">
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
                    setIsActiveFormType(itemFormType);
                  }}
                >
                  {itemFormType}
                </div>
              ))}
            </div>
            <div className="mt-2 flex flex-row gap-4">
              {STAGE_LIST.map((itemStage: any, indexStage: number) => (
                <CheckBox
                  key={indexStage}
                  label={itemStage.name}
                  type="checkbox"
                  name=""
                  value={itemStage.checked}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    onChangeStage(e, itemStage.name)
                  }
                  classNameLabel={"text-[11px]"}
                />
              ))}
            </div>
          </div>

          {/* TOTAL CONFIRMATION BELL */}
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
          {/* TOTAL CONFIRMATION BELL */}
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
            <label className="block whitespace-nowrap font-medium">
              Date Return
            </label>
            <DatePicker
              name="Date_Return_From"
              picker="date"
              className="w-full h-[39px]"
              onChange={(_, dateString) => {
                formik.setFieldValue("Date_Return_From", dateString);
              }}
            />
          </div>
          <div>
            <label className="block whitespace-nowrap font-medium mt-5"></label>
            <DatePicker
              name="Date_Return_To"
              picker="date"
              className="w-full h-[39px]"
              onChange={(_, dateString) => {
                formik.setFieldValue("Date_Return_To", dateString);
              }}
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
              <div className="flex flex-row gap-2">
                <CheckBox
                  label={"Return Status"}
                  type="checkbox"
                  name="Return_Status"
                  value={formik.values.Return_Status}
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
          </div>
        </form>

        {/* RETURN LAB CONFIRM BELL */}
        <ReturnLabConfirmBell
          modal={modalLabConfirmationBell}
          setModal={setModalLabConfirmationBell}
          filterReturn={{
            Form_Type: isActiveFormType,
            Stage: isActiveStage,
            Category: formik.values.Category,
            Article: formik.values.Article,
            Lab_No: formik.values.Lab_No,
            Date_Return_From: formik.values.Date_Return_From,
            Date_Return_To: formik.values.Date_Return_To,
            Hide_LookSee: formik.values.Hide_LookSee,
            Hide_Transfer: formik.values.Hide_Transfer,
            Hide_Dropped: formik.values.Hide_Dropped,
            Season: formik.values.Season,
            FD_Name: formik.values.FD_Name,
            Test_Type: formik.values.Test_Type,
          }}
        />
        {/* RETURN LAB CONFIRM BELL */}
      </div>
    </React.Fragment>
  );
};

export default ReturnSearch;
