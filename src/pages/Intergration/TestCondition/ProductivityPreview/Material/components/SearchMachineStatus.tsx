import { useEffect, useState } from "react";
import { useFormik } from "formik";
import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";
import Button from "../../../../../../components/common/Button";

import ProductivityReviewApi from "../../../../../../api/ProductivityReview/ProductivityReview";

import Select from "../../../../../../components/common/Select";
import TestAssignmentApi from "../../../../../../api/TestAssignment/TestAssignment";

type Props = {
  page: { pages: number; pageSize: number; total: any };
  setFinishedGoodMachineStatusList: (data: Array<any>) => void;
  setPage: (data: Object) => void;
  currentPage: number;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
};

interface ListMachineName {
  value: string;
  name: string;
}

const SearchMachineStatus = ({
  page,
  setFinishedGoodMachineStatusList,
  setPage,
  currentPage,
  activeSort,
  setIsLoading,
}: Props) => {
  const [isSearch, setIsSearch] = useState(true);
  const [selectedMachine, setSelectedMachine] = useState("");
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

  const formik = useFormik({
    initialValues: {
      Machine_Name: "",
      // Model_ID: "",
      // Season: "",
      // Stage: "",
      // Article: "",
      // Category: "",
      // Product_Type: "",
      // Intended_Use: "",
      // Type_Method: "All",
      // Date: false,
      // CR2_Dealine: false,
      // BR_Date: false,
      // Date_From: new Date().toISOString().slice(0, 10),
      // Date_To: new Date().toISOString().slice(0, 10),
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const res =
          await ProductivityReviewApi.getFinishedGoodSampleDeliveryList(
            1,
            page.pageSize,
            {
              Machine_Name: selectedMachine,
            },
            activeSort
          );
        if (res.data.status == 200) {
          setIsLoading(false);
          setFinishedGoodMachineStatusList(res.data.data.machine);
          setPage({
            ...page,
            pages: Number(res.data.data.page),
            pageSize: res.data.data.pageSize,
            total: res.data.data.total,
          });
        }
      } catch (error) {}
    },
  });

  const getFinishedGoodSampleDeliveryList = async () => {
    setIsLoading(true);

    try {
      const res = await ProductivityReviewApi.getFinishedGoodSampleDeliveryList(
        currentPage,
        page.pageSize,
        {
          Machine_Name: selectedMachine,

          // Model_ID: formik.values.Model_ID,
          // Season: formik.values.Season,
          // Stage: formik.values.Stage,
          // Article: formik.values.Article,
          // Category: formik.values.Category,
          // Product_Type: formik.values.Product_Type,
          // Intended_Use: formik.values.Intended_Use,
          // Type_Method: formik.values.Type_Method,
          // Date: formik.values.Date,
          // CR2_Dealine: formik.values.CR2_Dealine,
          // BR_Date: formik.values.BR_Date,
          // Date_From: formik.values.Date_From,
          // Date_To: formik.values.Date_To,
        },
        activeSort
      );
      if (res.data.status === 200) {
        setIsLoading(false);
        setFinishedGoodMachineStatusList(res.data.data.machine);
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

  const handleMachineChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedMachine(event.target.value);
  };

  useEffect(() => {
    getFinishedGoodSampleDeliveryList();
  }, [currentPage, activeSort, Number(page.pageSize)]);

  return (
    <>
      <button
        type="button"
        className={
          "flex flex-row items-center text-[#659cf9] text-lg subpixel-antialiased tracking-wider mb-3"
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
          isSearch ? "max-h-[1000px] mb-4" : "max-h-0"
        } transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-10 lg:grid-cols-2 sm:grid-cols-1 gap-2`}
        onSubmit={formik.handleSubmit}
      >
        <div className="col-span-6 grid grid-cols-6 lg:grid-cols-2 sm:grid-cols-1 gap-2">
          <div>
            <Select
              label={"Machine Name"}
              name="Machine_Name"
              options={listMachineName}
              classNameLabel=""
              customClassNameSelect=" w-full uppercase !text-[13px]"
              value={selectedMachine}
              onChange={handleMachineChange}
            />
          </div>
          <div className="flex flex-row md:flex-col items-center mt-4 md:items-start gap-2">
            <Button
              label={"Search"}
              type="submit"
              className="bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 whitespace-nowrap"
            />
          </div>
        </div>
      </form>
    </>
  );
};

export default SearchMachineStatus;
