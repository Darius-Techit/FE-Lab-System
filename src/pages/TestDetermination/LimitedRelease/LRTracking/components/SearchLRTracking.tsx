import { useEffect, useState } from "react";
import { useFormik } from "formik";
import Input from "../../../../../components/common/Input";
import Button from "../../../../../components/common/Button";

type Props = {
  page: { pages: number; pageSize: number; total: any };
  setMachineLogSheetFinishedGood: (data: Array<any>) => void;
  setPage: (data: Object) => void;
  currentPage: number;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
  refreshKey: number;
};

const SearchLRTracking = ({
  page,
  setMachineLogSheetFinishedGood,
  setPage,
  currentPage,
  activeSort,
  setIsLoading,
  refreshKey,
}: Props) => {
  const [isSearch, setIsSearch] = useState(true);

  const formik = useFormik({
    initialValues: {
      Released_Type: "",
      Rejected_Test: "",
      Season: "",
      Model_ID: "",
      Article: "",
      Category: "",
      Rel_Rej: "",
      Request_Status: "",
    },
    onSubmit: async (data) => {},
  });

  const getFinishedGoodMachineTestAssignmentList = async () => {
    try {
      //   const response = await TestAssignmentApi.getFinishedGoodMachineTestAssignmentList(
      //     currentPage,
      //     page.pageSize,
      //     {
      //       Lab_No: formik.values.Lab_No,
      //       Test_Method: formik.values.Test_Method,
      //       Status: formik.values.Status,
      //       Date_To: formik.values.Date_To,
      //       Date_From: formik.values.Date_From,
      //       Finished_Date: formik.values.Finished_Date,
      //       Test_Date: formik.values.Test_Date,
      //       Priority: formik.values.Priority,
      //     },
      //     activeSort
      //   );
      //   if (response.data.status === 200) {
      //   }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    getFinishedGoodMachineTestAssignmentList();
  }, [currentPage, activeSort, Number(page.pageSize), refreshKey]);

  return (
    <>
      <form
        className={` ${
          isSearch ? "max-h-[1000px] mb-4" : "max-h-0"
        } transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-10 lg:grid-cols-2 sm:grid-cols-1 gap-2`}
        onSubmit={formik.handleSubmit}
      >
        <div className="col-span-10 grid grid-cols-10 lg:grid-cols-2 sm:grid-cols-1 gap-2">
          <div>
            <Input
              label={"Released Type"}
              type="text"
              name="Released_Type"
              value={formik.values.Released_Type}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Rejected Test"}
              type="text"
              name="Rejected_Test"
              value={formik.values.Rejected_Test}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Season"}
              type="text"
              name="Season"
              value={formik.values.Season}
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
              label={"Article"}
              type="text"
              name="Article"
              value={formik.values.Article}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Category"}
              type="text"
              name="Category"
              value={formik.values.Category}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Rel/Rej"}
              type="text"
              name="Rel_Rej"
              value={formik.values.Rel_Rej}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Request Status"}
              type="text"
              name="Request_Status"
              value={formik.values.Request_Status}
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
        </div>
      </form>
    </>
  );
};

export default SearchLRTracking;
