import { useEffect, useState } from "react";
import { useFormik } from "formik";
import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";
import Radio from "../../../../../components/common/Radio";
import Button from "../../../../../components/common/Button";
import Input from "../../../../../components/common/Input";
import Select from "../../../../../components/common/Select";
import { StageData } from "../../../../../interface/Material";
import CheckBox from "../../../../../components/common/CheckBox";

type Props = {
  page: { pages: number; pageSize: number; total: any };
  setMaterialInfoData: (data: Array<any>) => void;
  setPage: (data: Object) => void;
  currentPage: number;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
};

const SearchMachineStatus = ({
  page,
  setMaterialInfoData,
  setPage,
  currentPage,
  activeSort,
  setIsLoading,
}: Props) => {
  const [isSearch, setIsSearch] = useState(true);

  const formik = useFormik({
    initialValues: {
      Machine: "",
      Model_ID: "",
      Season: "",
      Stage: "",
      Article: "",
      Category: "",
      Product_Type: "",
      Intended_Use: "",
      Type_Method: "All",
      Check_Date: "",
      Date_From: new Date().toISOString().slice(0, 10),
      Date_To: new Date().toISOString().slice(0, 10),
      Hide_Drop: false,
      Hide_Transfer: false,
      Dropped: false,
    },
    onSubmit: async (data) => {
      console.log(data);
    },
  });

  useEffect(() => {
    // getMaterialScheduleInf();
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
            <Input
              label={"Machine"}
              type="text"
              name="Machine"
              value={formik.values.Machine}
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
            <Input
              label={"Product Type"}
              type="text"
              name="Product_Type"
              value={formik.values.Product_Type}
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
          <div className=" flex flex-col gap-2 mt-2 ">
            <div className="flex gap-3">
              {["All", "Material", "FGT", "CT-09", "CMA"].map((option) => (
                <div className="mb-1" key={option}>
                  <Radio
                    label={option}
                    type="radio"
                    name="Type_Method"
                    value={option}
                    onChange={formik.handleChange}
                    checked={formik.values.Type_Method === option}
                    classNameCustomRadio={"!rounded-xl"}
                    classNameLabel="text-[14px] "
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <CheckBox
                label={"Hide Drop"}
                type="checkbox"
                name="Hide_Drop"
                value={formik.values.Hide_Drop}
                onChange={formik.handleChange}
                classNameLabel={"text-[11px]"}
              />
              <CheckBox
                label={"Hide Transfer"}
                type="checkbox"
                name="Hide_Transfer"
                value={formik.values.Hide_Transfer}
                onChange={formik.handleChange}
                classNameLabel={"text-[11px]"}
              />
              <CheckBox
                label={"Dropped"}
                type="checkbox"
                name="Dropped"
                value={formik.values.Dropped}
                onChange={formik.handleChange}
                classNameLabel={"text-[11px]"}
              />
            </div>
          </div>
        </div>
        <div className="col-span-3 grid grid-cols-3 gap-4 mt-2 sm:grid-cols-1">
          <div className="sm:flex gap-3">
            {["Date", "CR2 Dealine", "BR Date"].map((option) => (
              <div key={option} className="mb-1">
                <Radio
                  label={option}
                  type="radio"
                  name="Check_Date"
                  value={option}
                  onChange={formik.handleChange}
                  checked={formik.values.Check_Date === option}
                  classNameCustomRadio={"!rounded-xl"}
                  classNameLabel="text-[14px] "
                />
              </div>
            ))}
          </div>
          <div>
            <Input
              label={""}
              type="date"
              name="Date_From"
              classNameLabel="mt-2 "
              value={formik.values.Date_From}
              onChange={formik.handleChange}
              customClassNameInput={"!text-[14px]"}
            />
          </div>
          <div>
            <Input
              label={""}
              type="date"
              name="Date_To"
              classNameLabel="mt-2"
              value={formik.values.Date_To}
              onChange={formik.handleChange}
              customClassNameInput={"!text-[14px]"}
            />
          </div>
        </div>
        <div className="col-span-2 grid grid-cols-2 gap-2 mt-2 lg:col-span-6 mt-2 sm:col-span-6 sm:ml-0 lg:ml-0">
          <div>
            <Button
              label={"DAILY CAPACITY"}
              type="button"
              className="bg-[#d9d9d9] !px-0 !font-bold !text-black hover:bg-[#d9d9d9]/80 focus:ring-[#d9d9d9]/60 whitespace-nowrap w-[100%]"
            />
          </div>
          <div>
            <Button
              label={"DAILY TARGET"}
              type="button"
              className="bg-[#d9d9d9] !px-0 !font-bold !text-black hover:bg-[#d9d9d9]/80 focus:ring-[#d9d9d9]/60 whitespace-nowrap w-[100%]"
            />
          </div>
        </div>
        <div className="col-span-3 lg:col-span-6 mt-2 sm:col-span-6 sm:ml-0 lg:ml-0">
          <div className="flex flex-row md:flex-col items-center md:items-start gap-2">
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
