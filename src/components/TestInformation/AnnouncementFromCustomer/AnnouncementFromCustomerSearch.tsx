import { useFormik } from "formik";
import { RootState } from "../../../store";
import { useAppSelector } from "../../../hook/useAppSelector";

import React, { useEffect, useState } from "react";
import Input from "../../common/Input";
import Select from "../../common/Select";
import CheckBox from "../../common/CheckBox";
import Button from "../../common/Button";

import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";

import { AnnouncementFromCustomerSearchProps } from "../../../utils/props/AnnouncementFromCustomer";

import {
  ANNOUNCEMENT_FROM_CUSTOMER_CLASSIFICATION,
  ANNOUNCEMENT_FROM_CUSTOMER_STATUS,
} from "../../../utils/contanst/AnnouncementFromCustomer";
import { IAnnouncementFromCustomer } from "../../../utils/interface/AnnouncementFromCustomer";
import { ConvertDate } from "../../../utils/helper/convert";
import AnnouncementWithCustomerApi from "../../../api/AnnouncementFromCustomer/AnnouncementFromCustomer";
import { swalWithBootstrapButtons, Toast } from "../../../utils/helper/Toasts";

const AnnouncementFromCustomerSearch = ({
  page,
  setPage,
  setIsLoading,
  activeSort,
  setAnnouncementFromCustomerList,
  refreshKey,
  setRefreshKey,
  setCheckFunction,
  setModal,
  announcementFromCustomerDataSingle,
}: AnnouncementFromCustomerSearchProps) => {
  const { user } = useAppSelector((state: RootState) => state.authState);
  const [isSearch, setIsSearch] = useState<boolean>(true);

  // SEARCH
  const formik = useFormik({
    initialValues: {
      Classification: "",
      Announcement_Content: "",
      Amendment_Announcement: "",
      Type: "",
      Announcement_Date: "",
      Active: true,
      In_Active: true,
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const response =
          await AnnouncementWithCustomerApi.getAnnouncementFromCustomerList(
            1,
            {
              ...data,
            },
            activeSort
          );
        if (response.status === 201) {
          const dataCustom = response.data.data.map(
            (item: IAnnouncementFromCustomer) => {
              return {
                ...item,
                Announcement_Date: ConvertDate(item.Announcement_Date),
              };
            }
          );
          setIsLoading(false);
          setAnnouncementFromCustomerList(dataCustom);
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

  const fetchAnnouncementFromCustomer = async () => {
    setIsLoading(true);

    try {
      const response =
        await AnnouncementWithCustomerApi.getAnnouncementFromCustomerList(
          page,
          {
            Classification: formik.values.Classification,
            Announcement_Content: formik.values.Announcement_Content,
            Amendment_Announcement: formik.values.Amendment_Announcement,
            Type: formik.values.Type,
            Announcement_Date: formik.values.Announcement_Date,
            Active: formik.values.Active,
            In_Active: formik.values.In_Active,
          },
          activeSort
        );

      if (response.status === 201) {
        setIsLoading(false);

        const dataCustom = response.data.data.map(
          (item: IAnnouncementFromCustomer) => {
            return {
              ...item,
              Announcement_Date: ConvertDate(item.Announcement_Date),
            };
          }
        );
        setAnnouncementFromCustomerList(dataCustom);
      } else {
        if (response.data.data.length === 0) {
          setPage(page - 1);
        }

        setAnnouncementFromCustomerList((prev: IAnnouncementFromCustomer[]) => {
          const dataCustom = response.data.data.map(
            (item: IAnnouncementFromCustomer) => {
              return {
                ...item,
                Announcement_Date: ConvertDate(item.Announcement_Date),
              };
            }
          );

          const existingLabNos = new Set(prev.map((item) => item.ID)); // Create a set of existing Lab_Nos
          const newData = dataCustom.filter(
            (item: IAnnouncementFromCustomer) => !existingLabNos.has(item.ID)
          ); // Filter new data

          // Update existing entries and combine with new data
          const updatedList = prev.map((item) => {
            const foundItem = dataCustom.find(
              (newItem: IAnnouncementFromCustomer) => newItem.ID === item.ID
            );
            return foundItem ? { ...item, ...foundItem } : item; // Update existing item or return as is
          });

          return [...updatedList, ...newData]; // Combine updated entries with new data
        });
      }
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };

  useEffect(() => {
    fetchAnnouncementFromCustomer();
  }, [page, activeSort, refreshKey]);

  useEffect(() => {
    setPage(1);
  }, [activeSort, refreshKey]);
  // SEARCH

  // ACTION
  const onAddAnnouncementFromCustomer = () => {
    setCheckFunction("add");
    setModal((prev: any) => !prev);
  };

  const onEditAnnouncementFromCustomer = () => {
    if (Object.keys(announcementFromCustomerDataSingle).length !== 0) {
      setCheckFunction("edit");
      setModal((prev: any) => !prev);
    } else {
      Toast.fire({
        icon: "error",
        title:
          "Please choose a row on Announcement With Customer Table to remove",
      });
    }
  };

  const onRemoveAnnouncementFromCustomer = () => {
    if (Object.keys(announcementFromCustomerDataSingle).length !== 0) {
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
              const response =
                await AnnouncementWithCustomerApi.removeAnnouncementFromCustomer(
                  announcementFromCustomerDataSingle.ID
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
        title: "Please choose a row on Alignment With Customer Table to remove",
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
      <form
        className={`${
          isSearch ? "max-h-[1000px] mb-0" : "max-h-0"
        } transition-all duration-500 ease-in-out overflow-hidden flex flex-row gap-2 justify-between items-center`}
        onSubmit={formik.handleSubmit}
      >
        <div className="grid grid-cols-9 gap-2">
          <div>
            <Select
              label={"Classification"}
              name="Classification"
              options={ANNOUNCEMENT_FROM_CUSTOMER_CLASSIFICATION}
              value={formik.values.Classification}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Announcement Content"}
              type="text"
              name="Announcement_Content"
              value={formik.values.Announcement_Content}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Select
              label={"Type"}
              options={ANNOUNCEMENT_FROM_CUSTOMER_STATUS}
              name="Type"
              value={formik.values.Type}
              onChange={formik.handleChange}
            />
          </div>
          <div className="flex gap-[10px]">
            <CheckBox
              label={"Active"}
              type="checkbox"
              name="Active"
              value={formik.values.Active}
              onChange={formik.handleChange}
              classNameLabel={"text-[11px] tracking-widest"}
            />
            <CheckBox
              label={"In-Active"}
              type="checkbox"
              name="In_Active"
              value={formik.values.In_Active}
              onChange={formik.handleChange}
              classNameLabel={"text-[11px] tracking-widest"}
            />
          </div>
          <div className="col-span-2 flex flex-row items-center md:items-start gap-2 mt-5 md:mt-0">
            <Button
              label={"Search"}
              type="submit"
              className="text-white bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
            />
          </div>
        </div>
      </form>

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <div>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
              onClick={onAddAnnouncementFromCustomer}
            >
              Add
            </button>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-[#f7c600] via-[#f7c600] to-[#f7c600] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-[#f7c600] dark:focus:ring-[#f7c600] shadow-lg shadow-[#f7c600] dark:shadow-lg dark:shadow-[#f7c600] font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
              onClick={onEditAnnouncementFromCustomer}
            >
              Edit
            </button>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 text-sm px-5 py-2.5 text-center me-2 mb-5"
              onClick={onRemoveAnnouncementFromCustomer}
            >
              Delete
            </button>
          </div>
        )}
    </React.Fragment>
  );
};

export default AnnouncementFromCustomerSearch;
