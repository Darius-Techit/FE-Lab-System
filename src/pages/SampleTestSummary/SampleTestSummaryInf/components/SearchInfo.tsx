import { useEffect, useState } from "react";
import { useFormik } from "formik";

import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";
import Input from "../../../../components/common/Input";
import Button from "../../../../components/common/Button";
import SampleTestSummaryApi from "../../../../api/SampleTestSummary/SampleTestSummary";
import { listCategory } from "../../../../interface/Category";
import Select from "../../../../components/common/Select";

type Props = {
  page: number;
  setSampleTestSummaryData: (data: any) => void;
  setPage: (data: Object) => void;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
};

const SearchInf = ({
  page,
  setSampleTestSummaryData,
  activeSort,
  setIsLoading,
  setPage,
}: Props) => {
  const [isSearch, setIsSearch] = useState(true);
  const [typeChoose, setTypeChoose] = useState(listCategory[0].value);

  const formik = useFormik({
    initialValues: {
      Season: "",
      Category: "",
      Model_Name: "",
      Model_ID: "",
      Article: "",
      Stage: "",
      FD_Name: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);
      try {
        const res = await SampleTestSummaryApi.getSampleTestSummary(
          1,
          {
            ...data,
            Category: typeChoose,
          },
          activeSort
        );

        if (res.data.status == 200) {
          setIsLoading(false);

          setSampleTestSummaryData(res.data.data);
        }
      } catch (error: any) {
        console.log(error);
      }
    },
  });

  const getSampleTestSummary = async () => {
    const res = await SampleTestSummaryApi.getSampleTestSummary(
      page,
      {
        Season: formik.values.Season,
        Category: typeChoose,
        Model_Name: formik.values.Model_Name,
        Model_ID: formik.values.Model_ID,
        Article: formik.values.Article,
        Stage: formik.values.Stage,
        FD_Name: formik.values.FD_Name,
      },
      activeSort
    );

    if (res.data.status == 200) {
      setIsLoading(false);

      if (page === 1) {
        setSampleTestSummaryData(res.data.data);
      } else {
        setSampleTestSummaryData((prev: any[]) => [...prev, ...res.data.data]);
      }
    }
  };

  useEffect(() => {
    getSampleTestSummary();
  }, [page]);

  useEffect(() => {
    setPage(1);
    getSampleTestSummary();
  }, [typeChoose, activeSort]);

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
          isSearch ? "max-h-[1000px] mb-5" : "max-h-0"
        } transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-12 lg:grid-cols-2 sm:grid-cols-1 gap-2`}
        onSubmit={formik.handleSubmit}
      >
        <div>
          <Input
            label={"Season"}
            type="text"
            name="Season"
            value={formik.values.Season}
            onChange={formik.handleChange}
          />
        </div>
        {/* <div>
          <Select
            label={"Category"}
            name="Category"
            options={listCategory}
            classNameLabel=""
            value={typeChoose}
            onChange={(e) => setTypeChoose(e.target.value)}
          />
        </div> */}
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
            label={"Stage"}
            type="text"
            name="Stage"
            value={formik.values.Stage}
            onChange={formik.handleChange}
          />
        </div>
        <div>
          <Input
            label={"FD Name"}
            type="text"
            name="FD_Name"
            value={formik.values.FD_Name}
            onChange={formik.handleChange}
          />
        </div>
        <div className="flex flex-row md:flex-col items-center md:items-start gap-2 mt-4">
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

export default SearchInf;
