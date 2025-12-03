import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import { CgImport } from "react-icons/cg";
import Input from "../../common/Input";
import Button from "../../common/Button";
import FootwearStandardImportExcel from "./FootwearStandardImportExcel";
import FootwearStandardApi from "../../../api/FootwearStandard/FootwearStandard";
import { FootwearStandardSearchProps } from "../../../utils/props/FootwearStandard";
import { swalWithBootstrapButtons, Toast } from "../../../utils/helper/Toasts";
import { IFootwearStandard } from "../../../utils/interface/FootwearStandard";
import { ConvertAllDate, ConvertDate } from "../../../utils/helper/convert";
import { useAppSelector } from "../../../hook/useAppSelector";
import { RootState } from "../../../store";

const FootwearStandardSearch = ({
  page,
  setPage,
  setIsLoading,
  activeSort,
  setFootwearStandardList,
  refreshKey,
  setRefreshKey,
  setCheckFunction,
  setModal,
  footwearStandardDataSingle,
}: FootwearStandardSearchProps) => {
  const { user } = useAppSelector((state: RootState) => state.authState);
  const [isSearch, setIsSearch] = useState<boolean>(true);

  // IMPORT EXCEL
  const [openModalImportExcel, setOpenModalImportExcel] = useState(false);
  // IMPORT EXCEL

  // SEARCH
  const formik = useFormik({
    initialValues: {
      Document_ID: "",
      Old_Code: "",
      Document_Content: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const response = await FootwearStandardApi.getFootwearStandardList(
          1,
          {
            ...data,
          },
          activeSort
        );

        if (response.status === 201) {
          const dataCustom = response.data.data.map(
            (item: IFootwearStandard) => {
              return {
                ...item,
                Latest_Updated_Date: ConvertDate(item.Latest_Updated_Date),
                Modified: ConvertAllDate(item.Modified),
              };
            }
          );

          setIsLoading(false);
          setFootwearStandardList(dataCustom);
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

  const fetchFootwearStandardList = async () => {
    setIsLoading(true);

    try {
      const response = await FootwearStandardApi.getFootwearStandardList(
        page,
        {
          Document_ID: formik.values.Document_ID,
          Old_Code: formik.values.Old_Code,
          Document_Content: formik.values.Document_Content,
        },
        activeSort
      );

      if (response.status === 201) {
        setIsLoading(false);

        if (page === 1) {
          const dataCustom = response.data.data.map(
            (item: IFootwearStandard) => {
              return {
                ...item,
                Latest_Updated_Date: ConvertDate(item.Latest_Updated_Date),
                Modified: ConvertAllDate(item.Modified),
              };
            }
          );

          setFootwearStandardList(dataCustom);
        } else {
          if (response.data.data.length === 0) {
            setPage(page - 1);
          }

          setFootwearStandardList((prev: IFootwearStandard[]) => {
            const dataCustom = response.data.data.map(
              (item: IFootwearStandard) => {
                return {
                  ...item,
                  Latest_Updated_Date: ConvertDate(item.Latest_Updated_Date),
                  Modified: ConvertAllDate(item.Modified),
                };
              }
            );

            const existingLabNos = new Set(
              prev.map((item) => item.Document_ID)
            ); // Create a set of existing Lab_Nos
            const newData = dataCustom.filter(
              (item: IFootwearStandard) => !existingLabNos.has(item.Document_ID)
            ); // Filter new data

            // Update existing entries and combine with new data
            const updatedList = prev.map((item) => {
              const foundItem = dataCustom.find(
                (newItem: IFootwearStandard) =>
                  newItem.Document_ID === item.Document_ID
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
    fetchFootwearStandardList();
  }, [page, activeSort, refreshKey]);

  useEffect(() => {
    setPage(1);
  }, [activeSort, refreshKey]);
  // SEARCH

  // ACTION
  const onAddFootwearStandard = () => {
    setCheckFunction("add");
    setModal((prev: any) => !prev);
  };

  const onEditFootwearStandard = () => {
    if (Object.keys(footwearStandardDataSingle).length !== 0) {
      setCheckFunction("edit");
      setModal((prev: any) => !prev);
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row on Footwear Standard Table to remove",
      });
    }
  };

  const onRemoveFootwearStandard = async () => {
    if (Object.keys(footwearStandardDataSingle).length !== 0) {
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
              const response = await FootwearStandardApi.removeFootwearStandard(
                footwearStandardDataSingle.Document_ID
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
        title: "Please choose a row on Footwear Standard Table to remove",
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
              label={"Document ID"}
              type="text"
              name="Document_ID"
              value={formik.values.Document_ID}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Old Code"}
              type="text"
              name="Old_Code"
              value={formik.values.Old_Code}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Document Content"}
              type="text"
              name="Document_Content"
              value={formik.values.Document_Content}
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
        <div
          className="border-2 border-dashed px-5 py-3 transition-all duration-300 ease-in-out cursor-pointer hover:border-black/30 hover:text-[#2058dd]"
          onClick={() => setOpenModalImportExcel(!openModalImportExcel)}
        >
          <div className="flex flex-row gap-3 items-center">
            <CgImport size={23} />
            <span className="whitespace-nowrap">Import Excel</span>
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
              onClick={onAddFootwearStandard}
            >
              Add
            </button>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-[#f7c600] via-[#f7c600] to-[#f7c600] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-[#f7c600] dark:focus:ring-[#f7c600] shadow-lg shadow-[#f7c600] dark:shadow-lg dark:shadow-[#f7c600] font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-5"
              onClick={onEditFootwearStandard}
            >
              Edit
            </button>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 text-sm px-5 py-2.5 text-center me-2 mb-5"
              onClick={onRemoveFootwearStandard}
            >
              Delete
            </button>
          </div>
        )}

      {/* ACTION */}
      {openModalImportExcel && (
        <FootwearStandardImportExcel
          modal={openModalImportExcel}
          setModal={setOpenModalImportExcel}
          setRefreshKey={setRefreshKey}
        />
      )}
      {/* ACTION  */}
    </React.Fragment>
  );
};

export default FootwearStandardSearch;
