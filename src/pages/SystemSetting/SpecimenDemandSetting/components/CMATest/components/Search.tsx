import { useEffect, useState } from "react";
import { useFormik } from "formik";
import { ICMAForm, TestTypeData } from "../../../../../../interface/CMAForm";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import Select from "../../../../../../components/common/Select";
import Button from "../../../../../../components/common/Button";
import Input from "../../../../../../components/common/Input";
import TestTypeApi from "../../../../../../api/TestType/TestType";

type Props = {
  setCMATestData: (data: ICMAForm | any) => void;
  page: {
    pages: number;
    pageSize: number;
    total: number | null;
  };
  setPage: (page: {
    pages: number;
    pageSize: number;
    total: number | null;
  }) => void;
  setCheckFunction: (item: string) => void;
  currentPage: number;
  setCurrentPage: (item: number) => void;
  refreshKey: number;
  openModal: boolean;
  setOpenModal: (item: boolean) => void;
  setIsLoading: (item: boolean) => void;
};

const Search = ({
  setCMATestData,
  page,
  setPage,
  setCheckFunction,
  currentPage,
  setCurrentPage,
  refreshKey,
  openModal,
  setOpenModal,
  setIsLoading,
}: Props) => {
  const [isSearch, setIsSearch] = useState(true);

  const formik = useFormik({
    initialValues: {
      Test_Type: "",
      Code: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const response = await TestTypeApi.getTestTypeCMA(
          1,
          page.pageSize,
          data
        );

        if (response.data.status === 200) {
          const transferData = await Promise.all(
            response.data.data.testType.map(async (item: any) => {
              const responseMethod = await TestTypeApi.getMethodCMA(
                item.ID_Test_Type
              );

              const transferMethod = responseMethod.data.data.map(
                (itemMethod: any) => {
                  return {
                    Method_Name: itemMethod.Method_Name,
                    Foot_Direction: itemMethod.Foot_Direction,
                    Quantity: itemMethod.Quantity,
                  };
                }
              );

              const transferData = {
                ID_Test_Type: item.ID_Test_Type,
                Test_Type: item.Test_Type,
                Category: item.Category,
                Construction_Type: item.Construction_Type,
                Method: item.Method,
                Product_Level: item.Product_Level,
                Code: item.Code,
                Size: item.Size,
                Method_List: [
                  {
                    Method_Name: "",
                    Foot_Direction: "Foot Direction",
                    Quantity: item.Pairs_Quantity + " pcs",
                  },
                  ...transferMethod,
                ],
              };

              return transferData;
            })
          );

          setCMATestData(transferData);
          const intialPage = {
            ...page,
            pages: Number(response.data.data.page),
            pageSize: response.data.data.pageSize,
            total: response.data.data.total,
          };
          setCurrentPage(Number(response.data.data.page));
          setPage(intialPage);
          setIsLoading(false);
        }
      } catch (error: any) {
        console.log(error);
      }
    },
  });

  const getTestTypeCMA = async () => {
    try {
      const response = await TestTypeApi.getTestTypeCMA(
        currentPage,
        page.pageSize,
        {
          Test_Type: formik.values.Test_Type,
          Code: formik.values.Code,
        }
      );

      if (response.data.status === 200) {
        const transferData = await Promise.all(
          response.data.data.testType.map(async (item: any) => {
            const responseMethod = await TestTypeApi.getMethodCMA(
              item.ID_Test_Type
            );

            const transferMethod = responseMethod.data.data.map(
              (itemMethod: any) => {
                return {
                  Method_Name: itemMethod.Method_Name,
                  Foot_Direction: itemMethod.Foot_Direction,
                  Quantity: itemMethod.Quantity,
                };
              }
            );

            const transferData = {
              ID_Test_Type: item.ID_Test_Type,
              Test_Type: item.Test_Type,
              Category: item.Category,
              Construction_Type: item.Construction_Type,
              Method: item.Method,
              Product_Level: item.Product_Level,
              Code: item.Code,
              Size: item.Size,
              Method_List: [
                {
                  Method_Name: "",
                  Foot_Direction: "Foot Direction",
                  Quantity: item.Pairs_Quantity + " pcs",
                },
                ...transferMethod,
              ],
            };

            return transferData;
          })
        );

        setCMATestData(transferData);
        const intialPage = {
          ...page,
          pages: Number(response.data.data.page),
          pageSize: response.data.data.pageSize,
          total: response.data.data.total,
        };
        setCurrentPage(Number(response.data.data.page));
        setPage(intialPage);
        setIsLoading(false);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTestTypeCMA();
  }, [currentPage, refreshKey, Number(page.pageSize)]);

  const onAddCMATest = () => {
    setCheckFunction("add");
    setOpenModal(!openModal);
  };
  return (
    <div className="flex flex-row justify-between mb-3">
      <div>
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
            isSearch ? "max-h-[1000px] mb-10" : "max-h-0"
          } transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-6 lg:grid-cols-2 sm:grid-cols-1 gap-2`}
          onSubmit={formik.handleSubmit}
        >
          <div>
            <Select
              label={"Test Type"}
              name="Test_Type"
              options={TestTypeData}
              classNameLabel="mb-3"
              value={formik.values.Test_Type}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Code"}
              type="text"
              name="Code"
              classNameLabel="mb-3"
              value={formik.values.Code}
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
      </div>
      <div className="float-right">
        <Button
          label={"Add"}
          type="button"
          className="bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 whitespace-nowrap"
          onClick={onAddCMATest}
        />
      </div>
    </div>
  );
};

export default Search;
