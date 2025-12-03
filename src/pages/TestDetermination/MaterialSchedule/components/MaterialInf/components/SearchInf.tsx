import { useEffect, useState } from "react";
import { useFormik } from "formik";
import Input from "../../../../../../components/common/Input";
import Button from "../../../../../../components/common/Button";
import CheckBox from "../../../../../../components/common/CheckBox";

import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";
import Radio from "../../../../../../components/common/Radio";
import { StageData } from "../../../../../../interface/Material";
import Select from "../../../../../../components/common/Select";
import MaterialScheduleApi from "../../../../../../api/Material/MaterialSchedule";

// import SampleSheduleApi from "../../../../../../api/SampleSchedule/SampleShedule";

type Props = {
  page: { pages: number; pageSize: number; total: any };
  setMaterialInfoData: (data: Array<any>) => void;
  setPage: (data: Object) => void;
  currentPage: number;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
  openModal: boolean;
  setOpenModal: (item: boolean) => void;
  setCheckFunction: (item: string) => void;
};

const SearchInf = ({
  page,
  setMaterialInfoData,
  setPage,
  currentPage,
  activeSort,
  setIsLoading,
  openModal,
  setOpenModal,
  setCheckFunction,
}: Props) => {
  const [isSearch, setIsSearch] = useState(true);
  const [getResult, setGetResult] = useState<string>("All");

  const formik = useFormik({
    initialValues: {
      Season: "",
      Supplier_Name: "",
      Article: "",
      FD: "",
      Category: "",
      Product_Level: "",
      Stage: "",
      Mat_Name: "",
      Mat_No: "",
      Lab_database: "",
      Result: "All",
    },
    onSubmit: async (data) => {
      console.log(data);
    },
  });

  const getMaterialScheduleInf = async () => {
    setIsLoading(true);

    try {
      const res = await MaterialScheduleApi.getMaterialScheduleInf(
        currentPage,
        page.pageSize,
        {
          // Model_ID: formik.values.Model_ID,
          // Season: formik.values.Season,
          // BR_Date: formik.values.BR_Date,
          // Article: formik.values.Article,
          // Category: formik.values.Category,
          // Product_Level: formik.values.Product_Level,
          // Hide_LookSee: formik.values.Hide_LookSee,
          // Hide_Transfer: formik.values.Hide_Transfer,
          // Hide_Dropped: formik.values.Hide_Dropped,
        },
        activeSort
      );
      if (res.data.status == 200) {
        setIsLoading(false);

        setMaterialInfoData(res.data.data.sample);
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
    // getMaterialScheduleInf();
  }, [currentPage, activeSort, Number(page.pageSize)]);

  // const addMaterial = async () => {
  //   setCheckFunction("add");
  //   setOpenModal(!openModal);
  // };

  // const editMaterial = async () => {
  //   setCheckFunction("edit");
  //   setOpenModal(!openModal);
  // };

  // const removeMaterial = async () => {};

  const onChangeResult = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    console.log(value);
    setGetResult(value);
    setIsLoading(true);
  };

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
        {/* <div className="col-span-6 grid grid-cols-6 lg:grid-cols-2 sm:grid-cols-1 gap-2">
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
              label={"Supplier Name"}
              type="text"
              name="Supplier_Name"
              value={formik.values.Supplier_Name}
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
              label={"FD"}
              type="text"
              name="FD"
              value={formik.values.FD}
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
              label={"Product Level"}
              type="text"
              name="Product_Level"
              value={formik.values.Product_Level}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Select
              label={"Stage"}
              name="Stage"
              options={StageData}
              // classNameLabel="mb-3"
              value={formik.values.Stage}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Mat Name"}
              type="text"
              name="Mat_Name"
              value={formik.values.Mat_Name}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"MatNo"}
              type="text"
              name="Mat_No"
              value={formik.values.Mat_No}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Lab database"}
              type="text"
              name="Lab_database"
              value={formik.values.Lab_database}
              onChange={formik.handleChange}
            />
          </div>
        </div> */}
        <div className="col-span-3 lg:col-span-1 ml-5 mb-2">
          <div className="grid grid-cols-3 lg:grid-cols-2 justify-around gap-2 mt-2 lg:mt-0">
            {[
              "New",
              "Pass",
              "Cancel",
              "Return",
              "Fail",
              "All",
              "Undertest",
              "Ltd_Release",
            ].map((option) => (
              <div key={option} className="flex flex-row gap-2">
                <Radio
                  label={option}
                  type="radio"
                  name="Result"
                  value={option}
                  // onChange={formik.handleChange}
                  // checked={formik.values.Result === option}
                  onChange={(e: any) => onChangeResult(e)}
                  checked={getResult === option}
                  classNameLabel="text-[11px]"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-2 lg:col-span-6 sm:col-span-6 mt-4 ml-4 sm:ml-0 lg:ml-0">
          {/* <div className="flex flex-row md:flex-col items-center md:items-start gap-2">
            <Button
              label={"Search"}
              type="submit"
              className="bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 whitespace-nowrap"
            />
          </div> */}
        </div>
      </form>
      {/* <div className="flex flex-row  items-center gap-2 mt-2">
        <button
          onClick={() => addMaterial()}
          className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
        >
          Add
        </button>
        <button
          onClick={() => editMaterial()}
          className="text-white bg-yellow-300 hover:bg-yellow-350 focus:ring-4 focus:outline-none focus:ring-yellow-300 dark:focus:ring-yellow-800 font-medium rounded-lg shadow-lg shadow-yellow-400/50 dark:shadow-lg dark:shadow-yellow-800/80 text-sm px-5 py-2.5 text-center me-2 mb-2"
        >
          Edit
        </button>
        <button
          onClick={() => removeMaterial()}
          className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 text-sm px-5 py-2.5 text-center me-2 mb-2"
        >
          Delete
        </button>
      </div> */}
    </>
  );
};

export default SearchInf;
