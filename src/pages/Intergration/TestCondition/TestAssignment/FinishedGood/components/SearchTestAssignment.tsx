import { useEffect, useState } from "react";
import { useFormik } from "formik";
import Button from "../../../../../../components/common/Button";
import Input from "../../../../../../components/common/Input";
import Select from "../../../../../../components/common/Select";
import {
  ITestAssignment,
  IMachineCondition,
  StatusData,
} from "../../../../../../interface/TestAssignment";
import CheckBox from "../../../../../../components/common/CheckBox";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import {
  swalWithBootstrapButtons,
  Toast,
} from "../../../../../../utils/helper/Toasts";
import TestAssignmentApi from "../../../../../../api/TestAssignment/TestAssignment";
import ExcelImage from "../../../../../../assets/images/excel.png";

import { DatePicker } from "antd";
import { useAppSelector } from "../../../../../../hook/useAppSelector";
import { RootState } from "../../../../../../store";
import ExportExcelApi from "../../../../../../api/ExportExcel/ExportExcel";

type Props = {
  page: { pages: number; pageSize: number; total: any };
  dataAssissment: ITestAssignment[];
  setMachineTestAssignmentFinishedGood: (data: Array<any>) => void;
  setPage: (data: Object) => void;
  currentPage: number;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
  refreshKey: number;
  machineNameSearch: IMachineCondition;
  setCheckMulti: (item: boolean) => void;
  setRefreshKey: (item: any) => void;
  totalPage: number;
  setTotalPage: (item: any) => void;
};

const SearchTestAssignment = ({
  page,
  setMachineTestAssignmentFinishedGood,
  setPage,
  currentPage,
  activeSort,
  setIsLoading,
  machineNameSearch,
  refreshKey,
  dataAssissment,
  setCheckMulti,
  setRefreshKey,
  totalPage,
  setTotalPage,
}: Props) => {
  const [isSearch, setIsSearch] = useState(true);
  const { user } = useAppSelector((state: RootState) => state.authState);

  const formik = useFormik({
    initialValues: {
      Article: "",
      Stage: "",
      Lab_No: "",
      Test_Method: "",
      Status: "",
      Tester_ID: "",
      Date_To: new Date().toISOString().slice(0, 10),
      Date_From: new Date().toISOString().slice(0, 10),
      Finished_Date: false,
      Test_Date: false,
      Lab_Received_Date: false,
      ETC: false,
      Priority: false,
    },
    onSubmit: async (data) => {
      setIsLoading(true);
      setCheckMulti(false);
      try {
        const res = await TestAssignmentApi.getFinishedGoodTestAssignmentList(
          1,
          page.pageSize,
          {
            ...data,
            ...machineNameSearch,
          },
          activeSort
        );

        if (res.data.status == 200) {
          setIsLoading(false);
          setMachineTestAssignmentFinishedGood(res.data.data.machine);
          setTotalPage(res.data.data.total);
          setPage({
            ...page,
            pages: Number(res.data.data.page),
            pageSize: res.data.data.pageSize,
            total: res.data.data.total,
          });
        }
      } catch (error: any) {
        console.log(error);
      }
    },
  });

  const getFinishedGoodTestAssignmentList = async () => {
    setIsLoading(true);

    try {
      const res = await TestAssignmentApi.getFinishedGoodTestAssignmentList(
        currentPage,
        page.pageSize,
        {
          Article: formik.values.Article,
          Stage: formik.values.Stage,
          Lab_No: formik.values.Lab_No,
          Test_Method: formik.values.Test_Method,
          Status: formik.values.Status,
          Tester_ID: formik.values.Tester_ID,
          Date_To: formik.values.Date_To,
          Date_From: formik.values.Date_From,
          Finished_Date: formik.values.Finished_Date,
          Test_Date: formik.values.Test_Date,
          Lab_Received_Date: formik.values.Lab_Received_Date,
          ETC: formik.values.ETC,
          Priority: formik.values.Priority,
          ...machineNameSearch,
        },
        activeSort
      );
      if (res.data.status === 200) {
        setIsLoading(false);

        setMachineTestAssignmentFinishedGood(res.data.data.machine);
        setTotalPage(res.data.data.total);

        setPage({
          ...page,
          pages: Number(res.data.data.page),
          pageSize: res.data.data.pageSize,
          total: res.data.data.total,
        });
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const handleOnTestDate = async () => {
    const checkMultiple = dataAssissment.filter(
      (item) => item.CheckMultiple && item.Status === "Waiting"
    );
    if (checkMultiple.length > 0) {
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, Confirm!",
          cancelButtonText: "No, cancel",
          reverseButtons: true,
        })
        .then(async (result) => {
          if (result.isConfirmed) {
            const selectedTestDate = checkMultiple.map((item) => ({
              Machine_Name: item.Machine_Name,
              Machine_No: item.Machine_No,
              Method_Name: item.Method_Name,
              Lab_No: item.Lab_No,
              Article: item.Article,
              Stage: item.Stage,
              ID_Register_Test: item.ID_Register_Test,
              Season: item.Season,
            }));
            const response =
              await TestAssignmentApi.addUpdateFinishedGoodAllTestDate(
                selectedTestDate
              );
            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Confirm",
                text: response.data.message,
                icon: "success",
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
            } else {
              swalWithBootstrapButtons.fire({
                title: "Error",
                text: response.data.message,
                icon: "error",
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
            }
          }
        });

      setCheckMulti(false);
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row in Test Assignment",
      });
    }
  };

  const handleOnConfirm = async () => {
    const checkMultiple = dataAssissment.filter(
      (item) => item.CheckMultiple && item.Status === "Testing"
    );
    if (checkMultiple.length > 0) {
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, Confirm!",
          cancelButtonText: "No, cancel",
          reverseButtons: true,
        })
        .then(async (result) => {
          if (result.isConfirmed) {
            const selectedTestDate = checkMultiple.map((item) => ({
              Machine_Name: item.Machine_Name,
              Machine_No: item.Machine_No,
              Method_Name: item.Method_Name,
              Lab_No: item.Lab_No,
              Article: item.Article,
              Stage: item.Stage,
              ID_Register_Test: item.ID_Register_Test,
              Season: item.Season,
            }));
            const response =
              await TestAssignmentApi.addUpdateFinishedGoodAllConfirmTester(
                selectedTestDate
              );
            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Confirm",
                text: response.data.message,
                icon: "success",
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
            } else {
              swalWithBootstrapButtons.fire({
                title: "Error",
                text: response.data.message,
                icon: "error",
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
            }
          }
        });

      setCheckMulti(false);
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row in Test Assignment",
      });
    }
  };

  const handleOnPriority = async () => {
    const checkMultiple = dataAssissment.filter(
      (item: any) => item.CheckMultiple && item.Status !== "Done"
    );

    if (checkMultiple.length > 0) {
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, Confirm!",
          cancelButtonText: "No, cancel",
          reverseButtons: true,
        })
        .then(async (result) => {
          if (result.isConfirmed) {
            const selectedPriority = checkMultiple.map((item) => ({
              Machine_Name: item.Machine_Name,
              Machine_No: item.Machine_No,
              Method_Name: item.Method_Name,
              Lab_No: item.Lab_No,
              Article: item.Article,
              Stage: item.Stage,
              ID_Register_Test: item.ID_Register_Test,
              Season: item.Season,
              Priority: !item.Priority,
            }));
            const response =
              await TestAssignmentApi.addUpdateFinishedGoodAllPriority(
                selectedPriority
              );
            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Confirm",
                text: response.data.message,
                icon: "success",
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
            } else {
              swalWithBootstrapButtons.fire({
                title: "Error",
                text: response.data.message,
                icon: "error",
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
            }
          }
        });

      setCheckMulti(false);
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row in Test Assignment",
      });
    }
  };

  const exportExcel = async () => {
    try {
      const response = await ExportExcelApi.getFinishedGoodTestAssignment({
        Article: formik.values.Article,
        Stage: formik.values.Stage,
        Lab_No: formik.values.Lab_No,
        Test_Method: formik.values.Test_Method,
        Status: formik.values.Status,
        Tester_ID: formik.values.Tester_ID,
        Date_To: formik.values.Date_To,
        Date_From: formik.values.Date_From,
        Finished_Date: formik.values.Finished_Date,
        Test_Date: formik.values.Test_Date,
        Lab_Received_Date: formik.values.Lab_Received_Date,
        ETC: formik.values.ETC,
        Priority: formik.values.Priority,
        ...machineNameSearch,
      })
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Test Assignment.xls");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    getFinishedGoodTestAssignmentList();
  }, [
    currentPage,
    activeSort,
    Number(page.pageSize),
    machineNameSearch,
    refreshKey,
  ]);

  return (
    <>
      <button
        type="button"
        className={
          "flex flex-row items-center text-[#659cf9] text-lg subpixel-antialiased tracking-wider mb-3 -mt-5"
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
        className={` ${isSearch ? "max-h-[1000px] mb-2" : "max-h-0"
          } transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-10 lg:grid-cols-2 sm:grid-cols-1 gap-2`}
        onSubmit={formik.handleSubmit}
      >
        <div className="col-span-10 grid grid-cols-10 lg:grid-cols-2 sm:grid-cols-1 gap-2">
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
              label={"Stage"}
              type="text"
              name="Stage"
              value={formik.values.Stage}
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
              label={"Test Method"}
              type="text"
              name="Test_Method"
              value={formik.values.Test_Method}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Select
              label={"Status"}
              name="Status"
              options={StatusData}
              value={formik.values.Status}
              onChange={formik.handleChange}
            />
          </div>
          <div className="col-span-2 lg:col-span-1">
            <div className="grid grid-cols-2 lg:grid-cols-2 md:grid-cols-2 gap-2 mt-2 lg:mt-0">
              <div className="flex items-center gap-2">
                <CheckBox
                  label={"Test Date"}
                  type="checkbox"
                  name="Test_Date"
                  value={formik.values.Test_Date}
                  onChange={formik.handleChange}
                  classNameLabel={"text-[11px]"}
                />
              </div>
              <div className="flex items-center gap-2">
                <CheckBox
                  label={"Finished Date"}
                  type="checkbox"
                  name="Finished_Date"
                  value={formik.values.Finished_Date}
                  onChange={formik.handleChange}
                  classNameLabel={"text-[11px]"}
                />
              </div>
              <div className="flex items-center gap-2">
                <CheckBox
                  label={"Lab Received Date"}
                  type="checkbox"
                  name="Lab_Received_Date"
                  value={formik.values.Lab_Received_Date}
                  onChange={formik.handleChange}
                  classNameLabel={"text-[11px]"}
                />
              </div>
              <div className="flex items-center gap-2">
                <CheckBox
                  label={"ETC"}
                  type="checkbox"
                  name="ETC"
                  value={formik.values.ETC}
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
            <label className="block whitespace-nowrap font-medium mb-[19px]"></label>
            <DatePicker
              name="Date_From"
              className="h-[39px]"
              // value={formik.values.BR_Date}
              onChange={(_, dateString) => {
                formik.setFieldValue("Date_From", dateString);
              }}
            />
          </div>
          <div className=" mt-6 ml-4  sm:ml-0 lg:ml-0">
            <CheckBox
              label={"Priority"}
              type="checkbox"
              name="Priority"
              value={formik.values.Priority}
              onChange={formik.handleChange}
              classNameLabel={"text-[14px]"}
            />
          </div>
          <div>
            <Input
              label={"Tester ID"}
              type="text"
              name="Tester_ID"
              value={formik.values.Tester_ID}
              onChange={formik.handleChange}
            />
          </div>
          <div className="flex flex-row md:flex-row items-end md:items-start gap-2 mt-2">
            <Button
              label={"Search"}
              type="submit"
              className="bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 whitespace-nowrap"
            />
            {(user.department === import.meta.env.VITE_LAB ||
              user.department === import.meta.env.VITE_IT) &&
              user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
                <>
                  <Button
                    label={"Test Date"}
                    type="button"
                    className="bg-[#ff851f] hover:bg-[#ff851f]/80 focus:ring-[#ff851f]/60 whitespace-nowrap"
                    onClick={() => handleOnTestDate()}
                  />
                  <Button
                    label={"Confirm"}
                    type="button"
                    className="bg-[#00b050] hover:bg-[#00b050]/80 focus:ring-[#00b050]/60 whitespace-nowrap"
                    onClick={() => handleOnConfirm()}
                  />
                  <Button
                    label={"Priority"}
                    type="button"
                    className="bg-blue-700 hover:bg-blue-700/80 focus:ring-blue-700/60 whitespace-nowrap"
                    onClick={() => handleOnPriority()}
                  />
                  <button
                    type="button"
                    className="flex flex-row items-center gap-2 text-sm text-center whitespace-nowrap"
                    onClick={() => exportExcel()}
                  >
                    <img src={ExcelImage} alt="excel" className="w-10" />
                    Export Excel
                  </button>
                </>
              )}
          </div>

        </div>
        {/* <div className="flex flex-row md:flex-row items-end md:items-start gap-2 mt-2"> */}
        {/* <Button
          label={"Search"}
          type="submit"
          className="bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 whitespace-nowrap"
        />
        {(user.department === import.meta.env.VITE_LAB ||
          user.department === import.meta.env.VITE_IT) &&
          user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
            <>
              <Button
                label={"Test Date"}
                type="button"
                className="bg-[#ff851f] hover:bg-[#ff851f]/80 focus:ring-[#ff851f]/60 whitespace-nowrap"
                onClick={() => handleOnTestDate()}
              />
              <Button
                label={"Confirm"}
                type="button"
                className="bg-[#00b050] hover:bg-[#00b050]/80 focus:ring-[#00b050]/60 whitespace-nowrap"
                onClick={() => handleOnConfirm()}
              />
              <Button
                label={"Priority"}
                type="button"
                className="bg-blue-700 hover:bg-blue-700/80 focus:ring-blue-700/60 whitespace-nowrap"
                onClick={() => handleOnPriority()}
              />
            </>
          )} */}
        {/* </div> */}
      </form >
      <div className="w-full font-bold whitespace-nowrap text-gray-700 text-[22px]">
        <div className="flex items-end justify-end">Total : {totalPage}</div>
      </div>
    </>
  );
};

export default SearchTestAssignment;
