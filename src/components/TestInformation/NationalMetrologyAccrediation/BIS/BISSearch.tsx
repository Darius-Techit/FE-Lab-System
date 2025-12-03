import React, { useEffect, useState } from "react";
import {
  swalWithBootstrapButtons,
  Toast,
} from "../../../../utils/helper/Toasts";

import { useFormik } from "formik";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import Input from "../../../common/Input";
import Button from "../../../common/Button";
import CheckBox from "../../../common/CheckBox";

import { RootState } from "../../../../store";
import { useAppSelector } from "../../../../hook/useAppSelector";
import { BISSearchProps } from "../../../../utils/props/NationalMetrologyAccrediationBIS";
import NationalMetrologyAccrediationBIS from "../../../../api/NationalMetrologyAccrediationBIS/NationalMetrologyAccrediationBIS";
import { IBIS } from "../../../../utils/interface/NationalMetrologyAccrediationBIS";

const BISSearch = ({
  page,
  setPage,
  setIsLoading,
  activeSort,
  setBISList,
  refreshKey,
  setRefreshKey,
  setCheckFunction,
  setModal,
  bisDataSingle,
}: BISSearchProps) => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [isSearch, setIsSearch] = useState<boolean>(true);

  const fetchBISList = async () => {
    setIsLoading(true);

    try {
      const response = await NationalMetrologyAccrediationBIS.getBISList(
        page,
        {
          IS_Code: formik.values.IS_Code,
          Indian_Standard: formik.values.Indian_Standard,
          Shoe_Type: formik.values.Shoe_Type,
          Active: formik.values.Active,
          In_Active: formik.values.In_Active,
        },
        activeSort
      );

      if (response.status === 201) {
        setIsLoading(false);

        if (page === 1) {
          setBISList(response.data.data);
        } else {
          if (response.data.data.length === 0) {
            setPage(page - 1);
          }

          setBISList((prev: IBIS[]) => {
            const existingID = new Set(prev.map((item) => item.ID)); // Create a set of existing Lab_Nos
            const newData = response.data.data.filter(
              (item: IBIS) => !existingID.has(item.ID)
            ); // Filter new data

            // Update existing entries and combine with new data
            const updatedList = prev.map((item) => {
              const foundItem = response.data.data.find(
                (newItem: IBIS) => newItem.ID === item.ID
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
    fetchBISList();
  }, [page, activeSort, refreshKey]);

  useEffect(() => {
    setPage(1);
  }, [activeSort, refreshKey]);

  // ACTION
  const formik = useFormik({
    initialValues: {
      IS_Code: "",
      Indian_Standard: "",
      Shoe_Type: "",
      Active: true,
      In_Active: true,
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const response = await NationalMetrologyAccrediationBIS.getBISList(
          1,
          {
            ...data,
          },
          activeSort
        );

        if (response.status === 201) {
          setIsLoading(false);
          setBISList(response.data.data);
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

  const onAddBIS = () => {
    setCheckFunction("add");
    setModal((prev: any) => !prev);
  };

  const onEditBIS = () => {
    if (Object.keys(bisDataSingle).length !== 0) {
      setCheckFunction("edit");
      setModal((prev: any) => !prev);
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row on BIS Table!",
      });
    }
  };

  const onRemoveBIS = () => {
    if (Object.keys(bisDataSingle).length !== 0) {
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
              const response = await NationalMetrologyAccrediationBIS.removeBIS(
                bisDataSingle.ID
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
        title: "Please choose a row on BIS Table to remove",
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
            <Input
              label={"IS Code"}
              type="text"
              name="IS_Code"
              value={formik.values.IS_Code}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Indian Standard"}
              type="text"
              name="Indian_Standard"
              value={formik.values.Indian_Standard}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Shoe Type"}
              type="text"
              name="Shoe_Type"
              value={formik.values.Shoe_Type}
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
              onClick={onAddBIS}
            >
              Add
            </button>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-[#f7c600] via-[#f7c600] to-[#f7c600] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-[#f7c600] dark:focus:ring-[#f7c600] shadow-lg shadow-[#f7c600] dark:shadow-lg dark:shadow-[#f7c600] font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
              onClick={onEditBIS}
            >
              Edit
            </button>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 text-sm px-5 py-2.5 text-center me-2 mb-5"
              onClick={onRemoveBIS}
            >
              Delete
            </button>
          </div>
        )}
    </React.Fragment>
  );
};

export default BISSearch;
