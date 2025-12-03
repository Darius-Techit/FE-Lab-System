import { useEffect, useState } from "react";
import { useFormik } from "formik";
import { swalWithBootstrapButtons, Toast } from "../../../utils/helper/Toasts";
import { RegisterBorrowSearchProps } from "../../../utils/props/SampleBorrowing";
import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";

import Button from "../../common/Button";
import CheckBox from "../../common/CheckBox";
import SampleBorrowingApi from "../../../api/SampleBorrowing/SampleBorrowing";
import { IRegisterBorrowing } from "../../../utils/interface/SampleBorrowing";
import { ConvertDate } from "../../../utils/helper/convert";
import { Socket } from "../../../utils/helper/socket";
import Select from "../../common/Select";
import { REGISTER_LAB_CONFIRM_DESTROY_LAB_STATUS } from "../../../utils/contanst/SampleBorrowing";
import Radio from "../../common/Radio";
import { DatePicker } from "antd";

import ExcelImage from "../../../assets/icons/Excel.png";
import ExportExcelApi from "../../../api/ExportExcel/ExportExcel";

const RegisterBorrowSearch = ({
  registerListDataSingle,
  setCheckFunction,
  setModal,
  setRegisterBorrowList,
  page,
  setPage,
  activeSort,
  filterRegisterList,
  setIsLoading,
  refreshKey,
  setRefreshKey,
  registerBorrowListDataSingle,
}: RegisterBorrowSearchProps) => {
  const [isSearch, setIsSearch] = useState(true);

  const formik = useFormik({
    initialValues: {
      Lab_Status: "",
      Lab_Status_Date: "Borrow Date",
      Lab_Status_Date_From: "",
      Lab_Status_Date_To: "",
      Borrow_Status: false,
      Return_Status: false,
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const response = await SampleBorrowingApi.getRegisterBorrowList(
          1,
          {
            Article: registerListDataSingle.Article
              ? registerListDataSingle.Article
              : filterRegisterList.Article,
            Cartoon_No: registerListDataSingle.Cartoon_No
              ? registerListDataSingle.Cartoon_No
              : filterRegisterList.Cartoon_No,
            Category: registerListDataSingle.Category
              ? registerListDataSingle.Category
              : filterRegisterList.Category,
            Estimate_Destroy_Year: registerListDataSingle.Estimate_Destroy_Year
              ? registerListDataSingle.Estimate_Destroy_Year
              : filterRegisterList.Estimate_Destroy_Year,
            Estimate_Destroy_Month:
              registerListDataSingle.Estimate_Destroy_Month
                ? registerListDataSingle.Estimate_Destroy_Month
                : filterRegisterList.Estimate_Destroy_Month,
            FD_Name: registerListDataSingle.FD_Name
              ? registerListDataSingle.FD_Name
              : filterRegisterList.FD_Name,
            Form_Type: registerListDataSingle.Form_Type
              ? registerListDataSingle.Form_Type
              : filterRegisterList.Form_Type,
            Hide_Dropped: registerListDataSingle.Hide_Dropped
              ? registerListDataSingle.Hide_Dropped
              : filterRegisterList.Hide_Dropped,
            Hide_LookSee: registerListDataSingle.Hide_LookSee
              ? registerListDataSingle.Hide_LookSee
              : filterRegisterList.Hide_LookSee,
            Hide_Transfer: registerListDataSingle.Hide_Transfer
              ? registerListDataSingle.Hide_Transfer
              : filterRegisterList.Hide_Transfer,
            Lab_No: registerListDataSingle.Lab_No
              ? registerListDataSingle.Lab_No
              : filterRegisterList.Lab_No,
            Season: registerListDataSingle.Season
              ? registerListDataSingle.Season
              : filterRegisterList.Season,
            Test_Type: registerListDataSingle.Test_Type
              ? registerListDataSingle.Test_Type
              : filterRegisterList.Test_Type,
            Lab_Status: data.Lab_Status,
            Lab_Status_Date: data.Lab_Status_Date,
            Lab_Status_Date_From: data.Lab_Status_Date_From,
            Lab_Status_Date_To: data.Lab_Status_Date_To,
            Borrow_Status: data.Borrow_Status,
            Return_Status: data.Return_Status,
          },
          activeSort
        );

        if (response.status === 201) {
          const dataCustom = response.data.data.map(
            (item: IRegisterBorrowing) => {
              return {
                ...item,
                Borrow_Dated: ConvertDate(item.Borrow_Dated),
                Return_Dated: ConvertDate(item.Return_Dated),
              };
            }
          );

          setIsLoading(false);
          setRegisterBorrowList(dataCustom);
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

  const fetchRegisterBorrowList = async () => {
    setIsLoading(true);

    try {
      if (filterRegisterList.Form_Type !== "") {
        const response = await SampleBorrowingApi.getRegisterBorrowList(
          page,
          {
            Article: registerListDataSingle.Article
              ? registerListDataSingle.Article
              : filterRegisterList.Article,
            Cartoon_No: registerListDataSingle.Cartoon_No
              ? registerListDataSingle.Cartoon_No
              : filterRegisterList.Cartoon_No,
            Category: registerListDataSingle.Category
              ? registerListDataSingle.Category
              : filterRegisterList.Category,
            Estimate_Destroy_Year: registerListDataSingle.Estimate_Destroy_Year
              ? registerListDataSingle.Estimate_Destroy_Year
              : filterRegisterList.Estimate_Destroy_Year,
            Estimate_Destroy_Month:
              registerListDataSingle.Estimate_Destroy_Month
                ? registerListDataSingle.Estimate_Destroy_Month
                : filterRegisterList.Estimate_Destroy_Month,
            FD_Name: registerListDataSingle.FD_Name
              ? registerListDataSingle.FD_Name
              : filterRegisterList.FD_Name,
            Form_Type: registerListDataSingle.Form_Type
              ? registerListDataSingle.Form_Type
              : filterRegisterList.Form_Type,
            Hide_Dropped: registerListDataSingle.Hide_Dropped
              ? registerListDataSingle.Hide_Dropped
              : filterRegisterList.Hide_Dropped,
            Hide_LookSee: registerListDataSingle.Hide_LookSee
              ? registerListDataSingle.Hide_LookSee
              : filterRegisterList.Hide_LookSee,
            Hide_Transfer: registerListDataSingle.Hide_Transfer
              ? registerListDataSingle.Hide_Transfer
              : filterRegisterList.Hide_Transfer,
            Lab_No: registerListDataSingle.Lab_No
              ? registerListDataSingle.Lab_No
              : filterRegisterList.Lab_No,
            Season: registerListDataSingle.Season
              ? registerListDataSingle.Season
              : filterRegisterList.Season,
            Test_Type: registerListDataSingle.Test_Type
              ? registerListDataSingle.Test_Type
              : filterRegisterList.Test_Type,
            Lab_Status: formik.values.Lab_Status,
            Lab_Status_Date: formik.values.Lab_Status_Date,
            Lab_Status_Date_From: formik.values.Lab_Status_Date_From,
            Lab_Status_Date_To: formik.values.Lab_Status_Date_To,
            Borrow_Status: formik.values.Borrow_Status,
            Return_Status: formik.values.Return_Status,
          },
          activeSort
        );

        if (response.status === 201) {
          setIsLoading(false);

          if (page === 1) {
            const dataCustom = response.data.data.map(
              (item: IRegisterBorrowing) => {
                return {
                  ...item,
                  Borrow_Dated: ConvertDate(item.Borrow_Dated),
                  Return_Dated: ConvertDate(item.Return_Dated),
                };
              }
            );

            setRegisterBorrowList(dataCustom);
          } else {
            if (response.data.data.length === 0) {
              setPage(page - 1);
            }

            const dataCustom = response.data.data.map(
              (item: IRegisterBorrowing) => {
                return {
                  ...item,
                  Borrow_Dated: ConvertDate(item.Borrow_Dated),
                  Return_Dated: ConvertDate(item.Return_Dated),
                };
              }
            );

            setRegisterBorrowList((prev: IRegisterBorrowing[]) => {
              const existingLabNos = new Set(prev.map((item) => item.Lab_No)); // Create a set of existing Lab_Nos
              const newData = dataCustom.filter(
                (item: IRegisterBorrowing) => !existingLabNos.has(item.Lab_No)
              ); // Filter new data

              // Update existing entries and combine with new data
              const updatedList = prev.map((item) => {
                const foundItem = dataCustom.find(
                  (newItem: IRegisterBorrowing) =>
                    newItem.Lab_No === item.Lab_No
                );
                return foundItem ? { ...item, ...foundItem } : item; // Update existing item or return as is
              });

              return [...updatedList, ...newData]; // Combine updated entries with new data
            });
          }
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
    fetchRegisterBorrowList();
  }, [
    page,
    filterRegisterList,
    registerListDataSingle,
    activeSort,
    refreshKey,
  ]);

  useEffect(() => {
    setPage(1);
  }, [activeSort, refreshKey, registerListDataSingle]);

  useEffect(() => {
    const handleFetchRegisterList = () => {
      setPage(1);
      fetchRegisterBorrowList();
    };

    Socket.on("confirm-register", handleFetchRegisterList);

    return () => {
      Socket.off("confirm-register", handleFetchRegisterList);
    };
  }, [Socket]);

  // ACTION
  const onAddRegisterBorrow = () => {
    if (Object.keys(registerListDataSingle).length !== 0) {
      setCheckFunction("add");
      setModal((prev: any) => !prev);
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row on Register Table to register Borrow",
      });
    }
  };

  const onEditRegisterBorrow = () => {
    if (![null, "", "Return"].includes(registerBorrowListDataSingle.Lab_Status))
      return Toast.fire({
        icon: "error",
        title: "Data confirmed!",
      });

    if (Object.keys(registerBorrowListDataSingle).length !== 0) {
      setCheckFunction("edit");
      setModal((prev: any) => !prev);
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row on Register Borrow Table to update Borrow",
      });
    }
  };

  const onRemoveRegisterBorrow = () => {
    if (Object.keys(registerBorrowListDataSingle).length !== 0) {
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
            try {
              const response = await SampleBorrowingApi.removeRegisterBorrow(
                registerBorrowListDataSingle.ID,
                registerBorrowListDataSingle.ID_Register_Test,
                registerBorrowListDataSingle.Lab_No
              );

              if (response.status === 200) {
                swalWithBootstrapButtons.fire({
                  title: "Delete",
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
              }
            } catch (error: any) {
              Toast.fire({
                icon: "error",
                title: error.response.data.message,
              });
            }
          }
        });
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row on Register Borrow Table to remove",
      });
    }
  };

  const exportExcel = async (filter: any) => {
    if (filter.Form_Type !== "") {
      try {
        const response = await ExportExcelApi.getRegisterBorrow(filter);
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "Register Borrow.xls");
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
    }
  };
  // ACTION

  return (
    <div>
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
        className={` ${
          isSearch ? "max-h-[1000px] mb-0" : "max-h-0"
        } transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-12 lg:grid-cols-6 md:grid-cols-2  gap-2`}
        onSubmit={formik.handleSubmit}
      >
        <div>
          <Select
            label="Lab Status"
            name="Lab_Status"
            options={REGISTER_LAB_CONFIRM_DESTROY_LAB_STATUS}
            value={formik.values.Lab_Status}
            onChange={formik.handleChange}
          />
        </div>
        <div>
          <div className="grid grid-cols-1 gap-3">
            {["Borrow Date", "Return Date"].map((option) => (
              <div className="mb-1" key={option}>
                <Radio
                  label={option}
                  type="radio"
                  name="Lab_Status_Date"
                  value={option}
                  onChange={formik.handleChange}
                  checked={formik.values.Lab_Status_Date === option}
                  classNameCustomRadio={"!rounded-xl"}
                  classNameLabel="text-[10px] "
                />
              </div>
            ))}
          </div>
        </div>
        <div>
          <DatePicker
            name="Lab_Status_Date_From"
            picker="date"
            className="w-full h-[39px] mt-5"
            onChange={(_, dateString) => {
              formik.setFieldValue("Lab_Status_Date_From", dateString);
            }}
          />
        </div>
        <div>
          <DatePicker
            name="Lab_Status_Date_To"
            picker="date"
            className="w-full h-[39px] mt-5"
            onChange={(_, dateString) => {
              formik.setFieldValue("Lab_Status_Date_To", dateString);
            }}
          />
        </div>
        <div className="mt-7 md:mt-2">
          <CheckBox
            label={"Borrow Status"}
            type="checkbox"
            name="Borrow_Status"
            value={formik.values.Borrow_Status}
            onChange={formik.handleChange}
            classNameLabel={"text-[11px]"}
          />
        </div>
        <div className="mt-7 md:mt-2">
          <CheckBox
            label={"Return Status"}
            type="checkbox"
            name="Return_Status"
            value={formik.values.Return_Status}
            onChange={formik.handleChange}
            classNameLabel={"text-[11px]"}
          />
        </div>
        <div className="col-span-5 flex 2xl:col-span-5 xl:col-span-5 md:col-span-2 mt-5 md:mt-2">
          <Button
            label={"Search"}
            type="submit"
            className="text-white bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
          />

          <button
            type="button"
            className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
            onClick={onAddRegisterBorrow}
          >
            Register
          </button>
          <button
            type="button"
            className="text-white bg-gradient-to-r from-[#f7c600] via-[#f7c600] to-[#f7c600] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-[#f7c600] dark:focus:ring-[#f7c600] shadow-lg shadow-[#f7c600] dark:shadow-lg dark:shadow-[#f7c600] font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
            onClick={onEditRegisterBorrow}
          >
            Edit
          </button>
          <button
            type="button"
            className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 text-sm px-5 py-2.5 text-center me-2 mb-5"
            onClick={onRemoveRegisterBorrow}
          >
            Delete
          </button>
          <button
            type="button"
            className="flex flex-row items-center gap-2 text-sm text-center me-2 mb-5"
            onClick={() =>
              exportExcel({
                Article: registerListDataSingle.Article
                  ? registerListDataSingle.Article
                  : filterRegisterList.Article,
                Cartoon_No: registerListDataSingle.Cartoon_No
                  ? registerListDataSingle.Cartoon_No
                  : filterRegisterList.Cartoon_No,
                Category: registerListDataSingle.Category
                  ? registerListDataSingle.Category
                  : filterRegisterList.Category,
                Estimate_Destroy_Year:
                  registerListDataSingle.Estimate_Destroy_Year
                    ? registerListDataSingle.Estimate_Destroy_Year
                    : filterRegisterList.Estimate_Destroy_Year,
                Estimate_Destroy_Month:
                  registerListDataSingle.Estimate_Destroy_Month
                    ? registerListDataSingle.Estimate_Destroy_Month
                    : filterRegisterList.Estimate_Destroy_Month,
                FD_Name: registerListDataSingle.FD_Name
                  ? registerListDataSingle.FD_Name
                  : filterRegisterList.FD_Name,
                Form_Type: registerListDataSingle.Form_Type
                  ? registerListDataSingle.Form_Type
                  : filterRegisterList.Form_Type,
                Hide_Dropped: registerListDataSingle.Hide_Dropped
                  ? registerListDataSingle.Hide_Dropped
                  : filterRegisterList.Hide_Dropped,
                Hide_LookSee: registerListDataSingle.Hide_LookSee
                  ? registerListDataSingle.Hide_LookSee
                  : filterRegisterList.Hide_LookSee,
                Hide_Transfer: registerListDataSingle.Hide_Transfer
                  ? registerListDataSingle.Hide_Transfer
                  : filterRegisterList.Hide_Transfer,
                Lab_No: registerListDataSingle.Lab_No
                  ? registerListDataSingle.Lab_No
                  : filterRegisterList.Lab_No,
                Season: registerListDataSingle.Season
                  ? registerListDataSingle.Season
                  : filterRegisterList.Season,
                Test_Type: registerListDataSingle.Test_Type
                  ? registerListDataSingle.Test_Type
                  : filterRegisterList.Test_Type,
                Lab_Status: formik.values.Lab_Status,
                Lab_Status_Date: formik.values.Lab_Status_Date,
                Lab_Status_Date_From: formik.values.Lab_Status_Date_From,
                Lab_Status_Date_To: formik.values.Lab_Status_Date_To,
                Borrow_Status: formik.values.Borrow_Status,
                Return_Status: formik.values.Return_Status,
              })
            }
          >
            <img src={ExcelImage} alt="excel" className="w-10" />
            Export Excel
          </button>
        </div>
      </form>

      <div className="animate-bounce mt-5 whitespace-nowrap text-red-700 text-[18px]">
        If the department doesn’t collect the sample within 3 days after
        registration, the request will be canceled
      </div>
    </div>
  );
};

export default RegisterBorrowSearch;
