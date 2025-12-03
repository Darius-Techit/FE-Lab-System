import React, { useEffect, useState } from "react";
import {
  swalWithBootstrapButtons,
  Toast,
} from "../../../../utils/helper/Toasts";

import { useFormik } from "formik";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import Input from "../../../common/Input";
import Button from "../../../common/Button";

import { RootState } from "../../../../store";
import { useAppSelector } from "../../../../hook/useAppSelector";
import { CMASearchProps } from "../../../../utils/props/NationalMetrologyAccrediationCMA";
import NationalMetrologyAccrediationCMAApi from "../../../../api/NationalMetrologyAccrediationCMA/NationalMetrologyAccrediationCMA";

import { ICMA } from "../../../../utils/interface/NationalMetrologyAccrediationCMA";

const CMASearch = ({
  page,
  setPage,
  setIsLoading,
  activeSort,
  setCMAList,
  refreshKey,
  setRefreshKey,
  setCheckFunction,
  setModal,
  cmaDataSingle,
}: CMASearchProps) => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [isSearch, setIsSearch] = useState<boolean>(true);

  const fetchCMAList = async () => {
    setIsLoading(true);

    try {
      const response = await NationalMetrologyAccrediationCMAApi.getCMAList(
        page,
        {
          CMA_Code: formik.values.CMA_Code,
          CMA_Categories: formik.values.CMA_Categories,
          Sport_Category: formik.values.Sport_Category,
          Intended_Use: formik.values.Intended_Use,
        },
        activeSort
      );

      if (response.status === 201) {
        setIsLoading(false);

        if (page === 1) {
          setCMAList(response.data.data);
        } else {
          if (response.data.data.length === 0) {
            setPage(page - 1);
          }

          setCMAList((prev: ICMA[]) => {
            const existingID = new Set(prev.map((item) => item.ID)); // Create a set of existing Lab_Nos
            const newData = response.data.data.filter(
              (item: ICMA) => !existingID.has(item.ID)
            ); // Filter new data

            // Update existing entries and combine with new data
            const updatedList = prev.map((item) => {
              const foundItem = response.data.data.find(
                (newItem: ICMA) => newItem.ID === item.ID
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
    fetchCMAList();
  }, [page, activeSort, refreshKey]);

  useEffect(() => {
    setPage(1);
  }, [activeSort, refreshKey]);

  // ACTION
  const formik = useFormik({
    initialValues: {
      CMA_Code: "",
      CMA_Categories: "",
      Sport_Category: "",
      Intended_Use: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const response = await NationalMetrologyAccrediationCMAApi.getCMAList(
          1,
          {
            ...data,
          },
          activeSort
        );

        if (response.status === 201) {
          setIsLoading(false);
          setCMAList(response.data.data);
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

  const onAddCMA = () => {
    setCheckFunction("add");
    setModal((prev: any) => !prev);
  };

  const onEditCMA = () => {
    if (Object.keys(cmaDataSingle).length !== 0) {
      setCheckFunction("edit");
      setModal((prev: any) => !prev);
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row on CMA Table!",
      });
    }
  };

  const onRemoveCMA = () => {
    if (Object.keys(cmaDataSingle).length !== 0) {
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
                await NationalMetrologyAccrediationCMAApi.removeCMA(
                  cmaDataSingle.ID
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
        title: "Please choose a row on CMA Table to remove",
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
              label={"CMA Code"}
              type="text"
              name="CMA_Code"
              value={formik.values.CMA_Code}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"CMA Categories"}
              type="text"
              name="CMA_Categories"
              value={formik.values.CMA_Categories}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Sport Category/Age\nGroup/Product Type"}
              type="text"
              name="Sport_Category"
              classNameLabel="truncate"
              value={formik.values.Sport_Category}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Intended Use"}
              type="text"
              name="Intended_Use"
              value={formik.values.Intended_Use}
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
        </div>
      </form>

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <div>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
              onClick={onAddCMA}
            >
              Add
            </button>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-[#f7c600] via-[#f7c600] to-[#f7c600] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-[#f7c600] dark:focus:ring-[#f7c600] shadow-lg shadow-[#f7c600] dark:shadow-lg dark:shadow-[#f7c600] font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
              onClick={onEditCMA}
            >
              Edit
            </button>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 text-sm px-5 py-2.5 text-center me-2 mb-5"
              onClick={onRemoveCMA}
            >
              Delete
            </button>
          </div>
        )}
    </React.Fragment>
  );
};

export default CMASearch;
