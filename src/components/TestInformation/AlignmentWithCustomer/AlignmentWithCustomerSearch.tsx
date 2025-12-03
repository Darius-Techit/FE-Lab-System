import { useFormik } from "formik";
import { RootState } from "../../../store";
import { useAppSelector } from "../../../hook/useAppSelector";

import React, { useEffect, useState } from "react";
import { swalWithBootstrapButtons, Toast } from "../../../utils/helper/Toasts";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import Input from "../../common/Input";
import Select from "../../common/Select";
import Button from "../../common/Button";
import {
  ALIGNMENT_WITH_CUSTOMER_CLASSIFICATION,
  ALIGNMENT_WITH_CUSTOMER_TYPE,
} from "../../../utils/contanst/AlignmentWithCustomer";
import { AlignmentWithCustomerSearchProps } from "../../../utils/props/AlignmentWithCustomer";
import AlignmentWithCustomerApi from "../../../api/AlignmentWithCustomer/AlignmentWithCustomer";
import { IAlignmentWithCustomer } from "../../../utils/interface/AlignmentWithCustomer";
import { ConvertDate } from "../../../utils/helper/convert";

const AlignmentWithCustomerSearch = ({
  page,
  setPage,
  setIsLoading,
  activeSort,
  setAlignmentWithCustomerList,
  refreshKey,
  setRefreshKey,
  setCheckFunction,
  setModal,
  alignmentWithCustomerDataSingle,
}: AlignmentWithCustomerSearchProps) => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [isSearch, setIsSearch] = useState<boolean>(true);

  const formik = useFormik({
    initialValues: {
      Document_Content: "",
      Classification: "",
      LO_Alignment: "",
      Model_ID: "",
      Product_Name: "",
      Article: "",
      Type: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);
      try {
        const response =
          await AlignmentWithCustomerApi.getAlignmentWithCustomerList(
            1,
            {
              ...data,
            },
            activeSort
          );
        if (response.status === 201) {
          const dataCustom = response.data.data.map(
            (item: IAlignmentWithCustomer) => {
              return {
                ...item,
                Alignment_Date: ConvertDate(item.Alignment_Date),
              };
            }
          );
          setIsLoading(false);
          setAlignmentWithCustomerList(dataCustom);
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

  const fetchAlignmentWithCustomer = async () => {
    setIsLoading(true);

    try {
      const response =
        await AlignmentWithCustomerApi.getAlignmentWithCustomerList(
          page,
          {
            Document_Content: formik.values.Document_Content,
            Classification: formik.values.Classification,
            LO_Alignment: formik.values.LO_Alignment,
            Model_ID: formik.values.Model_ID,
            Product_Name: formik.values.Product_Name,
            Article: formik.values.Article,
            Type: formik.values.Type,
          },
          activeSort
        );

      if (response.status === 201) {
        setIsLoading(false);

        if (page === 1) {
          const dataCustom = response.data.data.map(
            (item: IAlignmentWithCustomer) => {
              return {
                ...item,
                Alignment_Date: ConvertDate(item.Alignment_Date),
              };
            }
          );

          setAlignmentWithCustomerList(dataCustom);
        } else {
          if (response.data.data.length === 0) {
            setPage(page - 1);
          }

          setAlignmentWithCustomerList((prev: IAlignmentWithCustomer[]) => {
            const dataCustom = response.data.data.map(
              (item: IAlignmentWithCustomer) => {
                return {
                  ...item,
                  Alignment_Date: ConvertDate(item.Alignment_Date),
                };
              }
            );

            const existingLabNos = new Set(prev.map((item) => item.ID)); // Create a set of existing Lab_Nos
            const newData = dataCustom.filter(
              (item: IAlignmentWithCustomer) => !existingLabNos.has(item.ID)
            ); // Filter new data

            // Update existing entries and combine with new data
            const updatedList = prev.map((item) => {
              const foundItem = dataCustom.find(
                (newItem: IAlignmentWithCustomer) => newItem.ID === item.ID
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
    fetchAlignmentWithCustomer();
  }, [page, activeSort, refreshKey]);

  useEffect(() => {
    setPage(1);
  }, [activeSort, refreshKey]);

  // ACTION
  const onAddAlignmentWithCustomer = () => {
    setCheckFunction("add");
    setModal((prev: any) => !prev);
  };

  const onEditAlignmentWithCustomer = () => {
    if (Object.keys(alignmentWithCustomerDataSingle).length !== 0) {
      setCheckFunction("edit");
      setModal((prev: any) => !prev);
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row on Alignment With Customer Table to remove",
      });
    }
  };

  const onRemoveAlignmentWithCustomer = () => {
    if (Object.keys(alignmentWithCustomerDataSingle).length !== 0) {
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
                await AlignmentWithCustomerApi.removeAlginmentWithCustomer(
                  alignmentWithCustomerDataSingle.ID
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
            <Input
              label={"Document Content"}
              type="text"
              name="Document_Content"
              value={formik.values.Document_Content}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Select
              label={"Classification"}
              name="Classification"
              options={ALIGNMENT_WITH_CUSTOMER_CLASSIFICATION}
              value={formik.values.Classification}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"LO Alignment"}
              type="text"
              name="LO_Alignment"
              value={formik.values.LO_Alignment}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Model ID"}
              type="text"
              name="Model_ID"
              value={formik.values.Model_ID}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Product Name"}
              type="text"
              name="Product_Name"
              value={formik.values.Product_Name}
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
            <Select
              label={"Type"}
              name="Type"
              options={ALIGNMENT_WITH_CUSTOMER_TYPE}
              value={formik.values.Type}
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
              onClick={onAddAlignmentWithCustomer}
            >
              Add
            </button>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-[#f7c600] via-[#f7c600] to-[#f7c600] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-[#f7c600] dark:focus:ring-[#f7c600] shadow-lg shadow-[#f7c600] dark:shadow-lg dark:shadow-[#f7c600] font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
              onClick={onEditAlignmentWithCustomer}
            >
              Edit
            </button>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 text-sm px-5 py-2.5 text-center me-2 mb-5"
              onClick={onRemoveAlignmentWithCustomer}
            >
              Delete
            </button>
          </div>
        )}
    </React.Fragment>
  );
};

export default AlignmentWithCustomerSearch;
