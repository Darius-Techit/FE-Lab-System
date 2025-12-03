import { useEffect, useState } from "react";
import ProductivityReviewApi from "../../../../../../api/ProductivityReview/ProductivityReview";
import TestAssignmentApi from "../../../../../../api/TestAssignment/TestAssignment";
import { ListMachineName } from "../../../../../../interface/TestAssignment";
import {
  TABLE_HEAD1,
  TABLE_HEAD2,
} from "../../../../../../interface/ProductivityReview";
import { useFormik } from "formik";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import Card from "../../../../../../components/common/Card";
import Input from "../../../../../../components/common/Input";
import Select from "../../../../../../components/common/Select";
import { DatePicker } from "antd";
import Typography from "../../../../../../components/common/Typography";
import NotYetBooked from "../components/Chart/NotYetBooked";
import NotYetReceived from "../components/Chart/NotYetReceived";
import Received from "../components/Chart/Received";
import TableSampleDelivery from "../components/SampleDelivery/components/Table/TableSampleDelivery";
import Button from "../../../../../../components/common/Button";

const listStatus = [
  { value: "", name: "" },
  { value: "Waiting", name: "Waiting" },
  { value: "Testing", name: "Testing" },
  { value: "Done", name: "Done" },
];

const SampleReceiptStatus = () => {
  const [
    finishedGoodgetFinishedGoodSampleReceiptStatus,
    setFinishedGoodgetFinishedGoodSampleReceiptStatus,
  ] = useState<any>([]);

  const [page, setPage] = useState<number>(1);
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD1[0].state,
    sortOrder: "asc",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSearch, setIsSearch] = useState(true);
  const [selectedMachine, setSelectedMachine] = useState("");
  const [listMachineName, setListMachineName] = useState<ListMachineName | any>(
    []
  );
  const [selectedStatus, setSelectedStatus] = useState("");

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
      Season: "SS27",
      Stage: "",
      Model_Name: "",
      Article: "",
      Category: "",
      Status: "",
      Date_To: new Date().toISOString().slice(0, 10),
      Date_From: new Date().toISOString().slice(0, 10),
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const res =
          await ProductivityReviewApi.getFinishedGoodSampleReceiptStatus(1, {
            ...data,
            Machine_Name: selectedMachine,
            activeSort,
          });
        if (res.data.status == 200) {
          // console.log(res.data.data.machine)
          setIsLoading(false);
          setFinishedGoodgetFinishedGoodSampleReceiptStatus(
            res.data.data.machine
          );
        }
      } catch (error) {}
    },
  });

  const getFinishedGoodSampleReceiptStatus = async () => {
    setIsLoading(true);

    try {
      const res =
        await ProductivityReviewApi.getFinishedGoodSampleReceiptStatus(page, {
          Machine_Name: selectedMachine,
          Date_To: formik.values.Date_To,
          Date_From: formik.values.Date_From,
          activeSort,
        });
      if (res.data.status === 200) {
        setIsLoading(false);

        if (page === 1) {
          setFinishedGoodgetFinishedGoodSampleReceiptStatus(
            res.data.data.machine
          );
        } else {
          setFinishedGoodgetFinishedGoodSampleReceiptStatus((prev: any[]) => [
            ...prev,
            ...res.data.data.machine,
          ]);
        }
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const handleMachineChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedMachine(event.target.value);
  };

  const handleStatusChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedStatus(event.target.value);
  };

  useEffect(() => {
    getFinishedGoodSampleReceiptStatus();
  }, [page, activeSort]);

  return (
    <>
      <Card classNameBackground="!py-0 !pt-2">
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
          <div className="col-span-10 grid grid-cols-10 lg:grid-cols-2 sm:grid-cols-1 gap-2">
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
            <div>
              <Input
                label={"Model Name"}
                type="text"
                name="Model_Name"
                value={formik.values.Model_Name}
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
                label={"Stage"}
                type="text"
                name="Stage"
                value={formik.values.Stage}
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
              <Select
                label={"Status"}
                name="Status"
                options={listStatus}
                classNameLabel=""
                customClassNameSelect=" w-full !text-[13px]"
                value={selectedStatus}
                onChange={handleStatusChange}
              />
            </div>

            <div>
              <label className="block whitespace-nowrap font-medium">
                Date
              </label>
              <DatePicker
                name="Date_To"
                className="h-[39px] w-full"
                // value={formik.values.BR_Date}
                onChange={(_, dateString) => {
                  formik.setFieldValue("Date_To", dateString);
                }}
              />
            </div>
            <div>
              <label className="block whitespace-nowrap font-medium mb-[18px]"></label>
              <DatePicker
                name="Date_From"
                className="h-[39px] w-full"
                // value={formik.values.BR_Date}
                onChange={(_, dateString) => {
                  formik.setFieldValue("Date_From", dateString);
                }}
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

        <div className="flex flex-col gap-3">
          <div className="relative w-full">
            <TableSampleDelivery
              header1={TABLE_HEAD1}
              header2={TABLE_HEAD2}
              data={finishedGoodgetFinishedGoodSampleReceiptStatus}
              page={page}
              setPage={setPage as any}
              activeSort={activeSort}
              setActiveSort={setActiveSort}
              isLoading={isLoading}
            />
          </div>
          <div className="flex justify-around gap-4 mt-10">
            <div className="w-full">
              <Typography
                name={`BY CATEGORY(Not yet booked)`}
                className={
                  "text-[16px] text-center font-bold text-black opacity-70"
                }
              />
              <NotYetBooked
                data={finishedGoodgetFinishedGoodSampleReceiptStatus}
                Season={formik.values.Season}
              />
            </div>
            <div className="w-full">
              <Typography
                name={`BY CATEGORY(Not yet received)`}
                className={
                  "text-[16px] text-center font-bold text-black opacity-70"
                }
              />
              <NotYetReceived
                data={finishedGoodgetFinishedGoodSampleReceiptStatus}
                Season={formik.values.Season}
              />
            </div>
            <div className="w-full">
              <Typography
                name={`BY CATEGORY(received)`}
                className={
                  "text-[16px] text-center font-bold text-black opacity-70"
                }
              />
              <Received
                data={finishedGoodgetFinishedGoodSampleReceiptStatus}
                Season={formik.values.Season}
              />
            </div>
          </div>
        </div>
      </Card>
    </>
  );
};

export default SampleReceiptStatus;
