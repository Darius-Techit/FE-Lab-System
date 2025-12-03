import { useEffect, useState } from "react";
import { MachineCapacitySettingSearchProps } from "../../../utils/props/MachineCapacitySetting";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import {
  IMachineCapacitySetting,
  IMachineName,
} from "../../../utils/interface/MachineCapacitySetting";

import Select from "../../common/Select";
import Button from "../../common/Button";
import TestAssignmentApi from "../../../api/TestAssignment/TestAssignment";
import { useFormik } from "formik";
import MachineTypeApi from "../../../api/MachineType/MachineType";
import { Toast } from "../../../utils/helper/Toasts";

const MachineCapacitySettingSearch = ({
  page,
  setMachineCapacityData,
  setPage,
  activeSort,
  setIsLoading,
  refreshKey,
}: MachineCapacitySettingSearchProps) => {
  const [isSearch, setIsSearch] = useState(true);
  const [listMachineName, setListMachineName] = useState<IMachineName | any>(
    []
  );

  // GET MACHINE NAME
  const fetchMachineName = async () => {
    try {
      const response = await TestAssignmentApi.getFinishedGoodMachineName();
      if (response.data.status === 200) {
        const updateListMachineName = response.data.data.map((item: any) => ({
          value: item.Machine_Name,
          name: item.Machine_Name,
        }));
        setListMachineName([{ value: "", name: "" }, ...updateListMachineName]);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchMachineName();
  }, []);
  // GET MACHINE NAME

  // SEARCH
  const formik = useFormik({
    initialValues: {
      Machine_Name: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const response = await MachineTypeApi.getMachineCapacity(
          1,
          data,
          activeSort
        );
        if (response.status == 200) {
          setIsLoading(false);
          setMachineCapacityData(response.data.data);
        }
      } catch (error: any) {
        console.log(error);
      }
    },
  });

  const fetchMachineCapacitySetting = async () => {
    try {
      const response = await MachineTypeApi.getMachineCapacity(
        page,
        {
          Machine_Name: formik.values.Machine_Name,
        },
        activeSort
      );

      if (response.status === 201) {
        setIsLoading(false);

        if (page === 1) {
          setMachineCapacityData(response.data.data);
        } else {
          if (response.data.data.length === 0) {
            setPage(page - 1);
          }

          setMachineCapacityData((prev: IMachineCapacitySetting[]) => {
            const existingID = new Set(prev.map((item) => item.ID));
            const newData = response.data.data.filter(
              (item: IMachineCapacitySetting) => !existingID.has(item.ID)
            );

            const updatedList = prev.map((item) => {
              const foundItem = response.data.data.find(
                (newItem: IMachineCapacitySetting) => newItem.ID === item.ID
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
    fetchMachineCapacitySetting();
  }, [page, activeSort, refreshKey]);

  useEffect(() => {
    setPage(1);
  }, [activeSort, refreshKey]);
  // SEARCH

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
    </>
  );
};

export default MachineCapacitySettingSearch;
