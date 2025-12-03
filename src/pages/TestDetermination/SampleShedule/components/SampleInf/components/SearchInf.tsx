import { useEffect, useState } from "react";
import { useFormik } from "formik";
import Button from "../../../../../../components/common/Button";
import CheckBox from "../../../../../../components/common/CheckBox";
import Input from "../../../../../../components/common/Input";
import ExcelImage from "../../../../../../assets/images/excel.png";

import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";
import SampleSheduleApi from "../../../../../../api/SampleSchedule/SampleShedule";
import { ConvertDate } from "../../../../../../utils/helper/convert";
import { listCategory } from "../../../../../../interface/Category";
import Select from "../../../../../../components/common/Select";

import { DatePicker } from "antd";
import { ISampleInf } from "../../../../../../interface/SampleShedule";
import ExportExcelApi from "../../../../../../api/ExportExcel/ExportExcel";

type Props = {
  page: number;
  sampleInfoData: ISampleInf;
  setSampleInfoData: (data: any) => void;
  setPage: (data: Object) => void;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
  setSearchForRegisterTest: (data: any) => void;
  searchForRegisterTest: any;
};

const SearchInf = ({
  page,
  setSampleInfoData,
  activeSort,
  setIsLoading,
  setPage,
  searchForRegisterTest,
  setSearchForRegisterTest,
}: Props) => {
  const [isSearch, setIsSearch] = useState(true);
  const [typeChoose, setTypeChoose] = useState(listCategory[0].value);

  const formik = useFormik({
    initialValues: {
      Model_ID: "",
      Season: "",
      BR_Date: "",
      Article: "",
      Product_Level: "",
      FD_Name: "",
      Main_Sub: "",
      Dev_Type: "",
      Hide_LookSee: true,
      Hide_Transfer: true,
      Hide_Dropped: true,
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const res = await SampleSheduleApi.getSampleInf(
          1,
          {
            ...data,
            Category: typeChoose,
          },
          activeSort
        );

        if (res.data.status == 200) {
          setIsLoading(false);
          const transferData = res.data.data.map((item: any) => {
            return {
              Article: item.Article,
              Category: item.Category,
              Construction_Type: item.Construction_Type,
              Division: item.Division,
              Dropped: item.Dropped,
              FD_Name: item.FD_Name,
              Main_Sub:
                item.Main_Sub?.charAt(0).toUpperCase() +
                item.Main_Sub?.toLowerCase().slice(1),
              Dev_Type: item.Dev_Type,
              Material_Way_ID: item.Material_Way_ID,
              Model_Name: item.Model_Name,
              Model_ID: item.Model_ID,
              Product_Level: item.Product_Level,
              Season: item.Season,
              Transfer: item.Transfer,
              LookSee: item.LookSee,
              Dev_Code: item.Dev_Code,
              BR_Date: ConvertDate(item.BR_Date),
              CR1_Deadline: ConvertDate(item.CR1_Deadline),
              CR2_Deadline: ConvertDate(item.CR2_Deadline),
            };
          });
          setSampleInfoData(transferData);
          setSearchForRegisterTest((prev: any) => ({
            ...prev,
            Model_ID: formik.values.Model_ID,
            Season: formik.values.Season,
            BR_Date: formik.values.BR_Date,
            Article: formik.values.Article,
            Category: typeChoose,
            Product_Level: formik.values.Product_Level,
            FD_Name: formik.values.FD_Name,
            Main_Sub: formik.values.Main_Sub,
            Dev_Type: formik.values.Dev_Type,
            Hide_LookSee: formik.values.Hide_LookSee,
            Hide_Transfer: formik.values.Hide_Transfer,
            Hide_Dropped: formik.values.Hide_Dropped,
          }));
        }
      } catch (error: any) {
        console.log(error);
      }
    },
  });

  const getSampleInf = async () => {
    setIsLoading(true);

    try {
      const res = await SampleSheduleApi.getSampleInf(
        page,
        {
          Model_ID: searchForRegisterTest.Model_ID
            ? searchForRegisterTest.Model_ID
            : formik.values.Model_ID,
          Season: formik.values.Season,
          BR_Date: formik.values.BR_Date,
          Article: formik.values.Article,
          Category: typeChoose,
          Product_Level: formik.values.Product_Level,
          FD_Name: formik.values.FD_Name,
          Main_Sub: formik.values.Main_Sub,
          Dev_Type: formik.values.Dev_Type,
          Hide_LookSee: formik.values.Hide_LookSee,
          Hide_Transfer: formik.values.Hide_Transfer,
          Hide_Dropped: formik.values.Hide_Dropped,
        },
        activeSort
      );
      if (res.data.status == 200) {
        setIsLoading(false);

        const transferData = res.data.data.map((item: any) => {
          return {
            Article: item.Article,
            Category: item.Category,
            Construction_Type: item.Construction_Type,
            Division: item.Division,
            Dropped: item.Dropped,
            FD_Name: item.FD_Name,
            Main_Sub:
              item.Main_Sub?.charAt(0).toUpperCase() +
              item.Main_Sub?.toLowerCase().slice(1),
            Dev_Type: item.Dev_Type,
            Material_Way_ID: item.Material_Way_ID,
            Model_Name: item.Model_Name,
            Model_ID: searchForRegisterTest.Model_ID
              ? searchForRegisterTest.Model_ID
              : item.Model_ID,
            Product_Level: item.Product_Level,
            Season: item.Season,
            Transfer: item.Transfer,
            LookSee: item.LookSee,
            ETA: item.ETA,
            Dev_Code: item.Dev_Code,
            BR_Date: ConvertDate(item.BR_Date),
            CR1_Deadline: ConvertDate(item.CR1_Deadline),
            CR2_Deadline: ConvertDate(item.CR2_Deadline),
          };
        });

        if (page === 1) {
          setSampleInfoData(transferData);
        } else {
          setSampleInfoData((prev: any[]) => [...prev, ...transferData]);
        }
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const exportExcel = async () => {
    try {
      const response = await ExportExcelApi.getSampleSchedule({
        Model_ID: formik.values.Model_ID,
        Season: formik.values.Season,
        BR_Date: formik.values.BR_Date,
        Article: formik.values.Article,
        Category: typeChoose,
        Product_Level: formik.values.Product_Level,
        FD_Name: formik.values.FD_Name,
        Main_Sub: formik.values.Main_Sub,
        Dev_Type: formik.values.Dev_Type,
        Hide_LookSee: formik.values.Hide_LookSee,
        Hide_Transfer: formik.values.Hide_Transfer,
        Hide_Dropped: formik.values.Hide_Dropped,
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Finished Good Report.xls");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSampleInf();
  }, [page, typeChoose, activeSort, searchForRegisterTest]);

  useEffect(() => {
    setPage(1);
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
          <label className="block whitespace-nowrap font-medium">BR Date</label>
          <DatePicker
            name="BR_Date"
            className="h-[39px]"
            // value={formik.values.BR_Date}
            onChange={(_, dateString) => {
              formik.setFieldValue("BR_Date", dateString);
            }}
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
          <Select
            label={"Category"}
            name="Category"
            options={listCategory}
            classNameLabel=""
            value={typeChoose}
            onChange={(e) => setTypeChoose(e.target.value)}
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
          <Input
            label={"FD Name"}
            type="text"
            name="FD_Name"
            value={formik.values.FD_Name}
            onChange={formik.handleChange}
          />
        </div>
        <div>
          <Input
            label={"Main/Sub Art"}
            type="text"
            name="Main_Sub"
            value={formik.values.Main_Sub}
            onChange={formik.handleChange}
          />
        </div>
        <div>
          <Input
            label={"Dev"}
            type="text"
            name="Dev_Type"
            value={formik.values.Dev_Type}
            onChange={formik.handleChange}
          />
        </div>
        <div className="col-span-2 lg:col-span-1">
          <div className="grid grid-cols-2 lg:grid-cols-1 justify-around gap-2 mt-2 lg:mt-0">
            <div className="flex flex-row gap-2">
              <CheckBox
                label={"Hide LookSee"}
                type="checkbox"
                name="Hide_LookSee"
                value={formik.values.Hide_LookSee}
                onChange={formik.handleChange}
                classNameLabel={"text-[11px]"}
              />
            </div>
            <div className="flex flex-row gap-2">
              <CheckBox
                label={"Hide Transfer"}
                type="checkbox"
                name="Hide_Transfer"
                value={formik.values.Hide_Transfer}
                onChange={formik.handleChange}
                classNameLabel={"text-[11px]"}
              />
            </div>
            <div className="flex flex-row gap-2">
              <CheckBox
                label={"Hide Dropped"}
                type="checkbox"
                name="Hide_Dropped"
                value={formik.values.Hide_Dropped}
                onChange={formik.handleChange}
                classNameLabel={"text-[11px]"}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-row col-span-2 md:flex-col items-center md:items-start gap-4 mt-2">
          <Button
            label={"Search"}
            type="submit"
            className="bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 whitespace-nowrap"
          />
          <button
            type="button"
            className="flex flex-row items-center gap-2 text-sm text-center me-2"
            onClick={() => exportExcel()}
          >
            <img src={ExcelImage} alt="excel" className="w-10" />
            Export Excel
          </button>
        </div>
      </form>
    </>
  );
};

export default SearchInf;
