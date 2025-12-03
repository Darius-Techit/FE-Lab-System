import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { MailSettingSearchProps } from "../../../utils/props/MailSetting";

import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";

import Input from "../../common/Input";
import Select from "../../common/Select";
import Button from "../../common/Button";
import MailSettingApi from "../../../api/MailSetting/MailSetting";

import { swalWithBootstrapButtons, Toast } from "../../../utils/helper/Toasts";
import {
  MAIL_SETTING_CATEGORY_LIST,
  MAIL_SETTING_MODULE,
} from "../../../utils/contanst/MailSetting";
import { IMailSetting } from "../../../utils/interface/MailSetting";

const MailSettingSearch = ({
  page,
  setMailSettingData,
  setPage,
  activeSort,
  setIsLoading,
  refreshKey,
  setCheckFunction,
  modal,
  setModal,
  data,
  setRefreshKey,
}: MailSettingSearchProps) => {
  const [isSearch, setIsSearch] = useState(true);
  const [getInfoDepartment, setGetInfoDepartment] = useState([
    {
      name: "",
      value: "",
    },
  ]);

  // ACTION
  const formik = useFormik({
    initialValues: {
      UserID: "",
      Module: "",
      Department_ID: "",
      Category_Name: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const response = await MailSettingApi.getMailSetting(
          1,
          data,
          activeSort
        );

        if (response.status === 201) {
          setIsLoading(false);
          setMailSettingData(response.data.data);
        }
      } catch (error: any) {
        Toast.fire({
          icon: "error",
          title: error.response.data.message,
        });
      }
    },
  });

  const addMailSetting = () => {
    setCheckFunction("add");
    setModal(!modal);
  };

  const removeMailSetting = () => {
    if (Object.entries(data).length !== 0) {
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
            const response = await MailSettingApi.removeMailSetting(
              data.UserID,
              data.Module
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
          }
        });
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a data in table!",
      });
    }
  };
  // ACTION

  // FETCH
  const fetchDepartment = async () => {
    try {
      const response = await MailSettingApi.getInfoDepartment();

      const transferData = response.data.data.map((item: any) => {
        return {
          name: item.Department_Name,
          value: item.Department_ID,
        };
      });

      setGetInfoDepartment([...getInfoDepartment, ...transferData]);
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };

  useEffect(() => {
    fetchDepartment();
  }, []);

  const fetchMailSetting = async () => {
    setIsLoading(true);

    try {
      const response = await MailSettingApi.getMailSetting(
        page,
        {
          UserID: formik.values.UserID,
          Module: formik.values.Module,
          Department_ID: formik.values.Department_ID,
          Category_Name: formik.values.Category_Name,
        },
        activeSort
      );

      if (response.status === 201) {
        setIsLoading(false);

        if (page === 1) {
          setMailSettingData(response.data.data);
        } else {
          if (response.data.data.length === 0) {
            setPage(page - 1);
          }

          setMailSettingData((prev: IMailSetting[]) => {
            const existingLabNos = new Set(prev.map((item) => item.UserID)); // Create a set of existing Lab_Nos
            const newData = response.data.data.filter(
              (item: IMailSetting) => !existingLabNos.has(item.UserID)
            ); // Filter new data

            // Update existing entries and combine with new data
            const updatedList = prev.map((item) => {
              const foundItem = response.data.data.find(
                (newItem: IMailSetting) => newItem.UserID === item.UserID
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
    fetchMailSetting();
  }, [page, activeSort, refreshKey]);

  useEffect(() => {
    setPage(1);
  }, [activeSort, refreshKey]);
  // FETCH

  return (
    <div className="relative mb-5">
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
        } transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-10 lg:grid-cols-2 sm:grid-cols-1 gap-2`}
        onSubmit={formik.handleSubmit}
      >
        <div>
          <Input
            label={"User ID"}
            type="text"
            name="UserID"
            value={formik.values.UserID}
            onChange={formik.handleChange}
          />
        </div>
        <div>
          <Select
            label={"Module"}
            name="Module"
            options={MAIL_SETTING_MODULE}
            value={formik.values.Module}
            onChange={formik.handleChange}
            helperText={
              formik.errors.Module && formik.touched.Module
                ? formik.errors.Module
                : null
            }
            whiteSpaceStyle="none"
          />
        </div>
        <div>
          <Select
            label={"Department"}
            name="Department_ID"
            options={getInfoDepartment}
            value={formik.values.Department_ID}
            onChange={formik.handleChange}
            helperText={
              formik.errors.Department_ID && formik.touched.Department_ID
                ? formik.errors.Department_ID
                : null
            }
          />
        </div>
        {formik.values.Department_ID === import.meta.env.VITE_FD && (
          <div>
            <Select
              label={"Category Name"}
              name="Category_Name"
              options={MAIL_SETTING_CATEGORY_LIST}
              value={formik.values.Category_Name}
              onChange={formik.handleChange}
              helperText={
                formik.errors.Category_Name && formik.touched.Category_Name
                  ? formik.errors.Category_Name
                  : null
              }
              whiteSpaceStyle="none"
            />
          </div>
        )}

        <div className="flex flex-row md:flex-row items-end md:items-start gap-2">
          <Button
            label={"Search"}
            type="submit"
            className="bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 whitespace-nowrap"
          />
          <Button
            label={"Add"}
            type="button"
            className="bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 whitespace-nowrap"
            onClick={addMailSetting}
          />
          <Button
            label={"Remove"}
            type="button"
            className="bg-red-500  hover:bg-red-500/90 focus:ring-red-400/60"
            onClick={removeMailSetting}
          />
        </div>
      </form>
    </div>
  );
};

export default MailSettingSearch;
