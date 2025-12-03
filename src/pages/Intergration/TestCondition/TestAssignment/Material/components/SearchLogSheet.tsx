import { useEffect, useState } from "react";
import { useFormik } from "formik";
import Button from "../../../../../../components/common/Button";
import Input from "../../../../../../components/common/Input";
import Select from "../../../../../../components/common/Select";
import { StatusData } from "../../../../../../interface/TestAssignment";
import CheckBox from "../../../../../../components/common/CheckBox";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import TestAssignmentApi from "../../../../../../api/TestAssignment/TestAssignment";

type Props = {
  page: { pages: number; pageSize: number; total: any };
  setMachineLogSheetMaterial: (data: Array<any>) => void;
  setPage: (data: Object) => void;
  currentPage: number;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
  refreshKey: number;
  machineNameSearch: string;
};

const SearchLogSheet = ({
  page,
  setMachineLogSheetMaterial,
  setPage,
  currentPage,
  activeSort,
  setIsLoading,
  machineNameSearch,
  refreshKey,
}: Props) => {
  const [isSearch, setIsSearch] = useState(true);

  const formik = useFormik({
    initialValues: {
      Lab_No: "",
      Test_Method: "",
      Status: "",
      Date_To: new Date().toISOString().slice(0, 10),
      Date_From: new Date().toISOString().slice(0, 10),
      Finished_Date: false,
      Test_Date: false,
      Priority: false,
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const res =
          await TestAssignmentApi.getFinishedGoodMachineTestAssignmentList(
            1,
            page.pageSize,
            {
              ...data,
              Machine_Name: machineNameSearch,
            },
            activeSort
          );

        if (res.data.status == 200) {
          setIsLoading(false);
          setMachineLogSheetMaterial(res.data.data.machine);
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
    },
  });

  const getFinishedGoodMachineTestAssignmentList = async () => {
    setIsLoading(true);

    try {
      const res =
        await TestAssignmentApi.getFinishedGoodMachineTestAssignmentList(
          currentPage,
          page.pageSize,
          {
            Lab_No: formik.values.Lab_No,
            Test_Method: formik.values.Test_Method,
            Status: formik.values.Status,
            Date_To: formik.values.Date_To,
            Date_From: formik.values.Date_From,
            Finished_Date: formik.values.Finished_Date,
            Test_Date: formik.values.Test_Date,
            Priority: formik.values.Priority,
            Machine_Name: machineNameSearch,
          },
          activeSort
        );
      if (res.data.status === 200) {
        setIsLoading(false);

        setMachineLogSheetMaterial(res.data.data.machine);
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

  useEffect(() => {
    getFinishedGoodMachineTestAssignmentList();
  }, [
    currentPage,
    activeSort,
    Number(page.pageSize),
    machineNameSearch,
    refreshKey,
  ]);

  return (
    <>
      <button
        type="button"
        className={
          "flex flex-row items-center text-[#659cf9] text-lg subpixel-antialiased tracking-wider mb-3 -mt-5"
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
        <div className="col-span-8 grid grid-cols-8 lg:grid-cols-2 sm:grid-cols-1 gap-2">
          <div>
            <Input
              label={"Lab No"}
              type="text"
              name="Lab_No"
              value={formik.values.Lab_No}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Test Method"}
              type="text"
              name="Test_Method"
              value={formik.values.Test_Method}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Select
              label={"Status"}
              name="Status"
              options={StatusData}
              classNameLabel="!text-[11px]"
              value={formik.values.Status}
              onChange={formik.handleChange}
            />
          </div>
          <div className="col-span-1 lg:col-span-1 mt-0 md:mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-1 justify-around gap-2 mt-2 lg:mt-0">
              <div className="flex items-center gap-2">
                <CheckBox
                  label={"Test Date"}
                  type="checkbox"
                  name="Test_Date"
                  value={formik.values.Test_Date}
                  onChange={formik.handleChange}
                  classNameLabel={"text-[11px]"}
                />
              </div>
              <div className="flex items-center gap-2">
                <CheckBox
                  label={"Finished Date"}
                  type="checkbox"
                  name="Finished_Date"
                  value={formik.values.Finished_Date}
                  onChange={formik.handleChange}
                  classNameLabel={"text-[11px]"}
                />
              </div>
            </div>
          </div>
          <div>
            <Input
              label={"Date"}
              type="date"
              name="Date_To"
              value={formik.values.Date_To}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={""}
              type="date"
              name="Date_From"
              classNameLabel="mt-4 md:mt-0"
              value={formik.values.Date_From}
              onChange={formik.handleChange}
            />
          </div>
          <div className=" mt-6 ml-4  sm:ml-0 lg:ml-0">
            <CheckBox
              label={"Priority"}
              type="checkbox"
              name="Priority"
              value={formik.values.Priority}
              onChange={formik.handleChange}
              classNameLabel={"text-[14px]"}
            />
          </div>
          <div className="flex flex-row md:flex-col items-end md:items-start gap-2">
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

export default SearchLogSheet;
