import { useEffect, useState } from "react";
import { TesterDistributionSearchProps } from "../../../utils/props/TesterDistribution";
import { ListMachineName } from "../../../interface/TestAssignment";
import TestAssignmentApi from "../../../api/TestAssignment/TestAssignment";
import { useFormik } from "formik";
import MachineTypeApi from "../../../api/MachineType/MachineType";
import React from "react";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import Select from "../../common/Select";
import Button from "../../common/Button";
import { Toast } from "../../../utils/helper/Toasts";
import { ITesterDistribution } from "../../../utils/interface/TesterDistribution";

const TesterDistributionSearch = ({
  page,
  setMachineTypeData,
  setPage,
  activeSort,
  setIsLoading,
  refreshKey,
}: TesterDistributionSearchProps) => {
  const [isSearch, setIsSearch] = useState(true);
  const [listMachineName, setListMachineName] = useState<ListMachineName | any>(
    []
  );

  useEffect(() => {
    const fetchMachineName = async () => {
      try {
        const response = await TestAssignmentApi.getFinishedGoodMachineName();
        if (response.data.status === 200) {
          const updateListMachineName = response.data.data.map((item: any) => ({
            value: item.Machine_Name,
            name: item.Machine_Name,
          }));
          setListMachineName([
            { value: "", name: "" },
            ...updateListMachineName,
          ]);
        }
      } catch (error: any) {
        console.log(error);
      }
    };

    fetchMachineName();
  }, []);

  // SEARCH
  const formik = useFormik({
    initialValues: {
      Machine_Name: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const response = await MachineTypeApi.getMachineType(
          1,
          data,
          activeSort
        );

        if (response.status === 201) {
          setIsLoading(false);
          setMachineTypeData(response.data.data);
        }
      } catch (error: any) {
        Toast.fire({
          icon: "error",
          title: error.response.data.message,
        });
      }
    },
  });

  const fetchMachineTypeList = async () => {
    try {
      const response = await MachineTypeApi.getMachineType(
        page,
        {
          Machine_Name: formik.values.Machine_Name,
        },
        activeSort
      );

      if (response.status === 201) {
        setIsLoading(false);

        if (page === 1) {
          setMachineTypeData(response.data.data);
        } else {
          if (response.data.data.length === 0) {
            setPage(page - 1);
          }

          setMachineTypeData((prev: ITesterDistribution[]) => {
            const existingID = new Set(prev.map((item) => item.ID));
            const newData = response.data.data.filter(
              (item: ITesterDistribution) => !existingID.has(item.ID)
            );

            const updatedList = prev.map((item) => {
              const foundItem = response.data.data.find(
                (newItem: ITesterDistribution) => newItem.ID === item.ID
              );
              return foundItem ? { ...item, ...foundItem } : item;
            });

            return [...updatedList, ...newData];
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
    fetchMachineTypeList();
  }, [page, activeSort, refreshKey]);

  useEffect(() => {
    setPage(1);
  }, [activeSort, refreshKey]);
  // SEARCH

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
        className={` ${
          isSearch ? "max-h-[1000px] mb-5" : "max-h-0"
        } transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-8 lg:grid-cols-1 sm:grid-cols-1 gap-2`}
        onSubmit={formik.handleSubmit}
      >
        <div>
          <Select
            label={"Machine Name"}
            name="Machine_Name"
            options={listMachineName}
            customClassNameSelect="w-full uppercase !text-[13px]"
            value={formik.values.Machine_Name}
            onChange={formik.handleChange}
          />
        </div>

        <div className="flex flex-row md:flex-col items-end md:items-start gap-2">
          <Button
            label={"Search"}
            type="submit"
            className="bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 whitespace-nowrap"
          />
        </div>
      </form>
    </React.Fragment>
  );
};

export default TesterDistributionSearch;
