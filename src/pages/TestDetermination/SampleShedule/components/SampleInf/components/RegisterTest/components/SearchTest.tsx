import { useEffect, useState } from "react";
import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";
import { MdNotificationsActive } from "react-icons/md";

import Input from "../../../../../../../../components/common/Input";
import Button from "../../../../../../../../components/common/Button";
import { useFormik } from "formik";
import { ISampleInf } from "../../../../../../../../interface/SampleShedule";
import RegisterTestApi from "../../../../../../../../api/RegisterTest/RegisterTest";
import {
  FormTypeData,
  IRegisterTest,
  listCaseStatus,
  listStageData,
  listTestStatus,
  StageData,
} from "../../../../../../../../interface/RegisterTest";
import {
  swalWithBootstrapButtons,
  Toast,
} from "../../../../../../../../utils/helper/Toasts";
import CheckBox from "../../../../../../../../components/common/CheckBox";
import Select from "../../../../../../../../components/common/Select";
import CFMLabReceiveDate from "./CFMLabReceiveDate/CFMLabReceiveDate";
import SelectedMultiple from "../../../../../../../../components/common/SelectedMultiple";

import ExcelImage from "../../../../../../../../assets/images/excel.png";

import { DatePicker } from "antd";
import ExportExcelApi from "../../../../../../../../api/ExportExcel/ExportExcel";
import { useAppSelector } from "../../../../../../../../hook/useAppSelector";
import { RootState } from "../../../../../../../../store";
import ShowMainArticle from "./ShowMainArticle/ShowMainArticle";
import CommentReBooking from "./CommentReBooking/CommentReBooking";

type Props = {
  page: number;
  setPage: (data: Object) => void;
  sampleInfoData: ISampleInf;
  registerTestData: IRegisterTest;
  setRegisterTest: (data: IRegisterTest | any) => void;
  refreshKey: number;
  setRefreshKey: (item: any) => void;
  openModal: boolean;
  setOpenModal: (item: boolean) => void;
  activeSort: { sortField: string; sortOrder: string };
  setActiveRow: (row: null | number | undefined) => void;
  setGetChooseRow?: (data: any) => void;
  searchForRegisterTest: any;
  setIsLoading: (data: any) => void;
  setCheckFunction: (item: string) => void;
  setSearchForRegisterTest: (data: any) => void;
};

const SearchTest = ({
  sampleInfoData,
  registerTestData,
  setRegisterTest,
  refreshKey,
  setRefreshKey,
  openModal,
  setOpenModal,
  activeSort,
  setActiveRow,
  setGetChooseRow,
  searchForRegisterTest,
  page,
  setPage,
  setIsLoading,
  setCheckFunction,
  setSearchForRegisterTest,
}: Props) => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [isSearch, setIsSearch] = useState(true);
  const [typeChoose, setTypeChoose] = useState(StageData[0].value);
  const [typeChooseFormType, setTypeChooseFormType] = useState(
    FormTypeData[0].value
  );
  const [typeChooseTestStatus, setTypeChooseTestStatus] = useState([]);
  const [typeChooseCaseStatus, setTypeChooseCaseStatus] = useState(
    listCaseStatus[0].value
  );
  const [checkLabGetDate, setCheckLabGetDate] = useState(false);
  const [openModalCFMLabReceiveDate, setOpenModalCFMLabReceiveDate] =
    useState<boolean>(false);

  const [openShowMainArticle, setOpenShowMainArticle] =
    useState<boolean>(false);

  const [openReBookingFD, setOpenReBookingFD] = useState<boolean>(false);

  const [checkArticleList, setCheckArticleList] = useState([]);
  const [pageArticleList, setPageArticleList] = useState<number>(1);
  const [numberArticle, setNumberArticle] = useState<number>(0);
  const [numberShareSubArt, setNumberShareSubArt] = useState<number>(0);
  const [totalPage, setTotalPage] = useState<number>(0);
  const formik = useFormik({
    initialValues: {
      Lab_No: "",
      Form_Type: "",
      ETA: false,
      Lab_Receive_Date: false,
      Booking_Date: false,
      Date_To: new Date().toISOString().slice(0, 10),
      Date_From: new Date().toISOString().slice(0, 10),
      Failed_Item: "",
      Staff_ID: "",
      Staff: "",
      Test_Type: "",
      Hide_Look: true,
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const response = await RegisterTestApi.getRegisterTest(1, {
          Model_ID: searchForRegisterTest.Model_ID
            ? searchForRegisterTest.Model_ID
            : "",
          Season: searchForRegisterTest.Season
            ? searchForRegisterTest.Season
            : sampleInfoData.Season,
          Article: searchForRegisterTest.Article
            ? searchForRegisterTest.Article
            : sampleInfoData.Article,
          Category: searchForRegisterTest.Category
            ? searchForRegisterTest.Category
            : "",
          Product_Level: searchForRegisterTest.Product_Level
            ? searchForRegisterTest.Product_Level
            : "",
          BR_Date: searchForRegisterTest.BR_Date
            ? searchForRegisterTest.BR_Date
            : "",
          FD_Name: searchForRegisterTest.FD_Name
            ? searchForRegisterTest.FD_Name
            : "",
          Hide_LookSee: searchForRegisterTest.Hide_LookSee
            ? searchForRegisterTest.Hide_LookSee
            : "",
          Hide_Transfer: searchForRegisterTest.Hide_Transfer
            ? searchForRegisterTest.Hide_Transfer
            : "",
          Hide_Dropped: searchForRegisterTest.Hide_Dropped
            ? searchForRegisterTest.Hide_Dropped
            : "",
          Dev_Type: searchForRegisterTest.Dev_Type
            ? searchForRegisterTest.Dev_Type
            : "",
          Lab: data.Lab_No,
          Form_Type: typeChooseFormType,
          Test_Type: data.Test_Type,
          ETA: data.ETA,
          Lab_Receive_Date: data.Lab_Receive_Date,
          Booking_Date: data.Booking_Date,
          Date_To: data.Date_To,
          Date_From: data.Date_From,
          Stage: typeChoose,
          Lab_Get_Date: checkLabGetDate,
          Delivery_Status: typeChooseTestStatus,
          Case_Status: typeChooseCaseStatus,
          Failed_Item: data.Failed_Item,
          Staff_ID: data.Staff_ID,
          Staff: data.Staff,
          Hide_Look: formik.values.Hide_Look,
          activeSort,
        });

        if (response.data.status === 200) {
          setIsLoading(false);
          setRegisterTest(response.data.data);
          setTotalPage(response.data.total);
        }
      } catch (error: any) {
        console.log(error);
      }
    },
  });

  const getRegisterTest = async (item: ISampleInf) => {
    setIsLoading(true);
    try {
      const response = await RegisterTestApi.getRegisterTest(page, {
        Model_ID: searchForRegisterTest.Model_ID
          ? searchForRegisterTest.Model_ID
          : "",
        Season: searchForRegisterTest.Season
          ? searchForRegisterTest.Season
          : item.Season,
        Article: searchForRegisterTest.Article
          ? searchForRegisterTest.Article
          : item.Article,
        Category: searchForRegisterTest.Category
          ? searchForRegisterTest.Category
          : "",
        Product_Level: searchForRegisterTest.Product_Level
          ? searchForRegisterTest.Product_Level
          : "",
        BR_Date: searchForRegisterTest.BR_Date
          ? searchForRegisterTest.BR_Date
          : "",
        FD_Name: searchForRegisterTest.FD_Name
          ? searchForRegisterTest.FD_Name
          : "",
        Hide_LookSee: searchForRegisterTest.Hide_LookSee
          ? searchForRegisterTest.Hide_LookSee
          : "",
        Hide_Transfer: searchForRegisterTest.Hide_Transfer
          ? searchForRegisterTest.Hide_Transfer
          : "",
        Hide_Dropped: searchForRegisterTest.Hide_Dropped
          ? searchForRegisterTest.Hide_Dropped
          : "",
        Dev_Type: searchForRegisterTest.Dev_Type
          ? searchForRegisterTest.Dev_Type
          : "",
        Lab: formik.values.Lab_No,
        Form_Type: typeChooseFormType,
        Test_Type: formik.values.Test_Type,
        ETA: formik.values.ETA,
        Lab_Receive_Date: formik.values.Lab_Receive_Date,
        Booking_Date: formik.values.Booking_Date,
        Date_To: formik.values.Date_To,
        Date_From: formik.values.Date_From,
        Stage: typeChoose,
        Lab_Get_Date: checkLabGetDate,
        Delivery_Status: typeChooseTestStatus,
        Case_Status: typeChooseCaseStatus,
        Failed_Item: formik.values.Failed_Item,
        Staff_ID: formik.values.Staff_ID,
        Staff: formik.values.Staff,
        Hide_Look: formik.values.Hide_Look,
        activeSort,
      });

      if (response.data.status === 200) {
        setIsLoading(false);

        if (page === 1) {
          setRegisterTest(response.data.data);
          setTotalPage(response.data.total);
        } else {
          setRegisterTest((prev: any[]) => [...prev, ...response.data.data]);
        }
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const onCheckArticleList = async () => {
    setIsLoading(true);
    try {
      const response = await RegisterTestApi.getRegisterTestArticleList(
        pageArticleList,
        {
          sortField: "Booking_Date",
          sortOrder: "desc",
        }
      );
      if (response.data.status === 200) {
        setIsLoading(false);

        setCheckArticleList(response.data.data);
        setNumberArticle(response.data.total);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getRegisterTestCountShareSubArt = async () => {
    try {
      const response = await RegisterTestApi.getRegisterTestCountShareSubArt();
      if (response.data.status === 200) {
        setNumberShareSubArt(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addRegisterTest = async () => {
    if (Object.entries(sampleInfoData).length !== 0) {
      setCheckFunction("add");
      setOpenModal(!openModal);
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row in Finished Good!",
      });
    }
  };

  const editRegisterTest = async () => {
    if (Object.entries(registerTestData).length !== 0) {
      if (
        registerTestData.Delivery_Status !== "Return" &&
        registerTestData.Delivery_Status !== "Booking"
      ) {
        return Toast.fire({
          icon: "error",
          title: "Edit applies only to booking and return!",
        });
      }

      setCheckFunction("edit");
      setOpenModal(!openModal);
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row in Register Test!",
      });
    }
  };

  const removeRegisterTest = () => {
    if (Object.entries(registerTestData).length !== 0) {
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          text: "You won't be able to recover this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, delete it!",
          cancelButtonText: "No, cancel",
          reverseButtons: true,
        })
        .then(async (result) => {
          if (result.isConfirmed) {
            const response = await RegisterTestApi.removeRegisterTest(
              registerTestData.ID_Register_Test,
              registerTestData.Season,
              registerTestData.Article,
              registerTestData.Lab_No
            );

            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Delete",
                text: response.data.message,
                icon: "success",
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
              setActiveRow(null);
              if (setGetChooseRow) {
                setGetChooseRow({});
              }
            } else {
              swalWithBootstrapButtons.fire({
                title: "Error",
                text: response.data.message,
                icon: "error",
              });
            }
          }
        });
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row in Register Test",
      });
    }
  };

  const hideRegisterTest = () => {
    if (Object.entries(registerTestData).length !== 0) {
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          text: "You won't be able to recover this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, hide it!",
          cancelButtonText: "No, cancel",
          reverseButtons: true,
        })
        .then(async (result) => {
          if (result.isConfirmed) {
            const response = await RegisterTestApi.hideRegisterTest(
              registerTestData.ID_Register_Test,
              registerTestData.Season,
              registerTestData.Article,
              registerTestData.Lab_No
            );

            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Hide",
                text: response.data.message,
                icon: "success",
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
              setActiveRow(null);
              if (setGetChooseRow) {
                setGetChooseRow({});
              }
            } else {
              swalWithBootstrapButtons.fire({
                title: "Error",
                text: response.data.message,
                icon: "error",
              });
            }
          }
        });
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row in Register Test",
      });
    }
  };

  const labReBookingRegisterTest = () => {
    if (Object.entries(registerTestData).length !== 0) {
      if (
        registerTestData.Delivery_Status !== "Booking" &&
        registerTestData.Delivery_Status !== "Completed"
      ) {
        swalWithBootstrapButtons
          .fire({
            title: "Are you sure?",
            text: "You won't be able to recover this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, Re-booking!",
            cancelButtonText: "No, cancel",
            reverseButtons: true,
          })
          .then(async (result) => {
            if (result.isConfirmed) {
              const response = await RegisterTestApi.labReBookingRegisterTest(
                registerTestData.ID_Register_Test,
                registerTestData.Season,
                registerTestData.Article,
                registerTestData.Lab_No
              );

              if (response.data.status === 200) {
                swalWithBootstrapButtons.fire({
                  title: "Booking",
                  text: response.data.message,
                  icon: "success",
                });
                setRefreshKey((oldKey: any) => oldKey + 1);
                setActiveRow(null);
                if (setGetChooseRow) {
                  setGetChooseRow({});
                }
              } else {
                swalWithBootstrapButtons.fire({
                  title: "Error",
                  text: response.data.message,
                  icon: "error",
                });
              }
            }
          });
      } else {
        Toast.fire({
          icon: "error",
          title: "Data is Completed or Booking status!",
        });
      }
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row in Register Test",
      });
    }
  };

  const fdReBookingRegisterTest = () => {
    if (Object.entries(registerTestData).length !== 0) {
      if (
        registerTestData.Delivery_Status === "Return" ||
        registerTestData.Delivery_Status === "Cancelled"
      ) {
        setOpenReBookingFD(!openReBookingFD);
      } else {
        Toast.fire({
          icon: "error",
          title: "Re-booking data is the Return or Cancelled status!",
        });
      }
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row in Register Test",
      });
    }
  };

  const exportExcel = async (item: ISampleInf) => {
    try {
      const response = await ExportExcelApi.getRegisterTest({
        Model_ID: searchForRegisterTest.Model_ID
          ? searchForRegisterTest.Model_ID
          : "",
        Season: searchForRegisterTest.Season
          ? searchForRegisterTest.Season
          : item.Season,
        Article: searchForRegisterTest.Article
          ? searchForRegisterTest.Article
          : item.Article,
        Category: searchForRegisterTest.Category
          ? searchForRegisterTest.Category
          : "",
        Product_Level: searchForRegisterTest.Product_Level
          ? searchForRegisterTest.Product_Level
          : "",
        BR_Date: searchForRegisterTest.BR_Date
          ? searchForRegisterTest.BR_Date
          : "",
        FD_Name: searchForRegisterTest.FD_Name
          ? searchForRegisterTest.FD_Name
          : "",
        Hide_LookSee: searchForRegisterTest.Hide_LookSee
          ? searchForRegisterTest.Hide_LookSee
          : "",
        Hide_Transfer: searchForRegisterTest.Hide_Transfer
          ? searchForRegisterTest.Hide_Transfer
          : "",
        Hide_Dropped: searchForRegisterTest.Hide_Dropped
          ? searchForRegisterTest.Hide_Dropped
          : "",
        Dev_Type: searchForRegisterTest.Dev_Type
          ? searchForRegisterTest.Dev_Type
          : "",
        Lab: formik.values.Lab_No,
        Form_Type: typeChooseFormType,
        Test_Type: formik.values.Test_Type,
        ETA: formik.values.ETA,
        Lab_Receive_Date: formik.values.Lab_Receive_Date,
        Booking_Date: formik.values.Booking_Date,
        Date_To: formik.values.Date_To,
        Date_From: formik.values.Date_From,
        Stage: typeChoose,
        Lab_Get_Date: checkLabGetDate,
        Delivery_Status: typeChooseTestStatus,
        Case_Status: typeChooseCaseStatus,
        Failed_Item: formik.values.Failed_Item,
        Staff_ID: formik.values.Staff_ID,
        Staff: formik.values.Staff,
        Hide_Look: formik.values.Hide_Look,
        activeSort,
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Register Test Report.xls");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    getRegisterTest(sampleInfoData);
  }, [page]);

  useEffect(() => {
    setPage(1);
    getRegisterTest(sampleInfoData);
  }, [
    sampleInfoData,
    refreshKey,
    typeChoose,
    typeChooseFormType,
    activeSort,
    typeChooseTestStatus,
    checkLabGetDate,
    typeChooseCaseStatus,
    searchForRegisterTest,
  ]);

  useEffect(() => {
    setPageArticleList(1);
    onCheckArticleList();
  }, [openModalCFMLabReceiveDate, refreshKey]);

  useEffect(() => {
    if (
      (user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
      user.showAll === (import.meta.env.VITE_SHOW_ALL === "true")
    ) {
      getRegisterTestCountShareSubArt();
    }
  }, [openShowMainArticle, refreshKey]);


  return (
    <>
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

      <form
        className={` ${isSearch ? "max-h-[1000px]" : "max-h-0"
          } transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-12 lg:grid-cols-2 sm:grid-cols-1 gap-2`}
        onSubmit={formik.handleSubmit}
      >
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
          <Select
            label={"Form Type"}
            name="Form_Type"
            options={FormTypeData}
            classNameLabel=""
            value={typeChooseFormType}
            onChange={(e) => setTypeChooseFormType(e.target.value)}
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
        <div className="col-span-2 lg:col-span-1">
          <div className="grid grid-cols-2 lg:grid-cols-1 justify-around gap-2 mt-3 lg:mt-0">
            <div className="flex items-center gap-2">
              <CheckBox
                label={"ETA"}
                type="checkbox"
                name="ETA"
                value={formik.values.ETA}
                onChange={formik.handleChange}
                classNameLabel={"text-[11px]"}
              />
            </div>
            <div className="flex items-center gap-2">
              <CheckBox
                label={"Lab Receive Date"}
                type="checkbox"
                name="Lab_Receive_Date"
                value={formik.values.Lab_Receive_Date}
                onChange={formik.handleChange}
                classNameLabel={"text-[11px]"}
              />
            </div>
            <div className="flex items-center gap-2">
              <CheckBox
                label={"Booking Date"}
                type="checkbox"
                name="Booking_Date"
                value={formik.values.Booking_Date}
                onChange={formik.handleChange}
                classNameLabel={"text-[11px]"}
              />
            </div>
          </div>
        </div>
        <div>
          <label className="block whitespace-nowrap font-medium">Date</label>
          <DatePicker
            name="Date_To"
            className="h-[39px]"
            // value={formik.values.BR_Date}
            onChange={(_, dateString) => {
              formik.setFieldValue("Date_To", dateString);
            }}
          />
        </div>
        <div>
          <label className="block whitespace-nowrap font-medium mb-[18px]"></label>
          <DatePicker
            name="Date_From"
            className="h-[39px]"
            // value={formik.values.BR_Date}
            onChange={(_, dateString) => {
              formik.setFieldValue("Date_From", dateString);
            }}
          />
        </div>
        <div>
          <Input
            label={"Failed Item"}
            type="text"
            name="Failed_Item"
            value={formik.values.Failed_Item}
            onChange={formik.handleChange}
          />
        </div>
        <div>
          <Input
            label={"Staff ID"}
            type="text"
            name="Staff_ID"
            value={formik.values.Staff_ID}
            onChange={formik.handleChange}
          />
        </div>
        <div>
          <Input
            label={"Staff"}
            type="text"
            name="Staff"
            value={formik.values.Staff}
            onChange={formik.handleChange}
          />
        </div>

        <div>
          <Select
            label={"Case Status"}
            name="Case Status"
            options={listCaseStatus}
            classNameLabel=""
            value={typeChooseCaseStatus}
            onChange={(e) => setTypeChooseCaseStatus(e.target.value)}
          />
        </div>
        <div className="flex flex-col items-start gap-2 mt-3">
          <CheckBox
            label={"Lab Get Date"}
            type="checkbox"
            name="Lab_Get_Date"
            value={checkLabGetDate}
            onChange={() => {
              setCheckLabGetDate(!checkLabGetDate);
            }}
            classNameLabel={"text-[11px]"}
          />
          <CheckBox
            label={"Hide Look"}
            type="checkbox"
            name="Hide_Look"
            value={formik.values.Hide_Look}
            onChange={formik.handleChange}
            classNameLabel={"text-[11px]"}
          />
        </div>
        <div>
          <SelectedMultiple
            label={"Stage"}
            name="Stage"
            options={listStageData}
            classNameLabel=""
            value={typeChoose}
            onChange={(e: any) => setTypeChoose(e.target.value)}
            checkNoAll={true}
            menuPortalTarget={document.body}
            menuPosition="absolute"
            menuPlacement="auto"
          />
        </div>
        <div className="col-span-1">
          <SelectedMultiple
            label={"Test Status"}
            name="Test Status"
            options={listTestStatus}
            classNameLabel=""
            value={typeChooseTestStatus}
            onChange={(e: any) => setTypeChooseTestStatus(e.target.value)}
            checkNoAll={true}
            menuPortalTarget={document.body}
            menuPosition="absolute"
            menuPlacement="auto"
          />
        </div>
        <div className="flex flex-row col-span-9 md:flex-col items-center md:items-start gap-2 mt-5 md:mt-0">
          <Button
            label={"Search"}
            type="submit"
            className="text-white bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
          />
          <button
            type="button"
            className="text-white bg-gradient-to-r from-gray-500 via-gray-500 to-gray-500 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-gray-300 dark:focus:ring-gray-800 shadow-lg shadow-gray-500/50 dark:shadow-lg dark:shadow-gray-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
          >
            Analysis
          </button>
          <button
            type="button"
            className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
            onClick={() => addRegisterTest()}
          >
            Add
          </button>
          <button
            type="button"
            className="text-white bg-gradient-to-r from-[#f7c600] via-[#f7c600] to-[#f7c600] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-[#f7c600] dark:focus:ring-[#f7c600] shadow-lg shadow-[#f7c600] dark:shadow-lg dark:shadow-[#f7c600] font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
            onClick={() => editRegisterTest()}
          >
            Edit
          </button>
          <button
            type="button"
            className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 text-sm px-5 py-2.5 text-center me-2 mb-5"
            onClick={() => removeRegisterTest()}
          >
            Delete
          </button>
          {(user.permission === import.meta.env.VITE_SUPERVISOR ||
            user.department === import.meta.env.VITE_IT ||
            ["29409", "20770"].includes(user.userid)) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
              <>
                <button
                  type="button"
                  className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
                  onClick={() => hideRegisterTest()}
                >
                  Hide
                </button>
                <button
                  type="button"
                  className="text-white bg-[#18656d] hover:bg-[#18656d]/80 focus:ring-4 focus:outline-none focus:ring-[#18656d]/50 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:hover:bg-[#18656d]/80 dark:focus:ring-[#18656d]/40 me-2 mb-5"
                  onClick={() => labReBookingRegisterTest()}
                >
                  Re-Booking (LAB)
                </button>
              </>
            )}
          {(user.department === import.meta.env.VITE_FD ||
            user.department === import.meta.env.VITE_IT) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
              <>
                <button
                  type="button"
                  className="text-white bg-[#ff7f1d] hover:bg-[#ff7f1d]/80 focus:ring-4 focus:outline-none focus:ring-[#ff7f1d]/50 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:hover:bg-[#ff7f1d]/80 dark:focus:ring-[#ff7f1d]/40 me-2 mb-5"
                  onClick={() => fdReBookingRegisterTest()}
                >
                  Re-Booking (FD)
                </button>
              </>
            )}
          <button
            type="button"
            className="flex flex-row items-center gap-2 text-sm text-center me-2 mb-5"
            onClick={() => exportExcel(sampleInfoData)}
          >
            <img src={ExcelImage} alt="excel" className="w-10" />
            Export Excel
          </button>
        </div>
      </form>
      <div className="flex items-center justify-between mb-5">
        <div className="flex gap-10 animate-bounce">
          {checkArticleList.length > 0 && (
            <div
              onClick={() =>
                setOpenModalCFMLabReceiveDate(!openModalCFMLabReceiveDate)
              }
              className="flex items-center gap-2 whitespace-nowrap cursor-pointer text-orange-500"
            >
              <div>
                <MdNotificationsActive size={38} />
              </div>
              <div className="text-[18px]">{numberArticle} new booking!</div>
            </div>
          )}
          {(user.department === import.meta.env.VITE_LAB ||
            user.department === import.meta.env.VITE_IT) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
              <>
                {numberShareSubArt > 0 && (
                  <div
                    onClick={() => setOpenShowMainArticle(!openShowMainArticle)}
                    className="flex items-center gap-2 whitespace-nowrap cursor-pointer text-red-700"
                  >
                    <div className="text-[18px]">
                      There are {numberShareSubArt} main art result updated.
                      Please share result to {numberShareSubArt} sub art
                    </div>
                  </div>
                )}
              </>
            )}
        </div>
        <div className="flex items-center font-bold whitespace-nowrap text-gray-700 text-[22px] mr-4">
          Total : {totalPage}
        </div>
      </div>

      {openShowMainArticle && (
        <ShowMainArticle
          openModal={openShowMainArticle}
          setOpenModal={setOpenShowMainArticle}
          setSearchForRegisterTest={setSearchForRegisterTest}
        />
      )}

      {openModalCFMLabReceiveDate && (
        <CFMLabReceiveDate
          openModal={openModalCFMLabReceiveDate}
          setOpenModal={setOpenModalCFMLabReceiveDate}
        />
      )}

      {openReBookingFD && (
        <CommentReBooking
          openModal={openReBookingFD}
          setOpenModal={setOpenReBookingFD}
          registerTestData={registerTestData}
          setActiveRow={setActiveRow}
          setGetChooseRow={setGetChooseRow}
          setRefreshKey={setRefreshKey}
        />
      )}
    </>
  );
};

export default SearchTest;
