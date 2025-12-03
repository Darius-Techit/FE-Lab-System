import { useFormik } from "formik";
import Input from "../../../../../components/common/Input";
import Button from "../../../../../components/common/Button";
import { ILimitedReleaseCMARiskyList } from "../../../../../interface/CMARiskyList";
import { useEffect } from "react";
import LimitedReleaseApi from "../../../../../api/LimitedRelease/LimitedRelease";

type Props = {
  setLimitedReleaseCMARiskyList: (
    data: ILimitedReleaseCMARiskyList | any
  ) => void;
  page: number;
  setPage: (data: Object) => void;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
  refreshKey: number;
  setRefreshKey: (item: any) => void;
};

const SearchCMARiskyList = ({
  page,
  setPage,
  setLimitedReleaseCMARiskyList,
  activeSort,
  setIsLoading,
  refreshKey,
}: Props) => {
  const formik = useFormik({
    initialValues: {
      Season: "",
      Model_ID: "",
      Article: "",
      Category: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);
      const response = await LimitedReleaseApi.getDataCMARiskyList(
        1,
        {
          ...data,
        },
        activeSort
      );

      if (response.data.status === 200) {
        setIsLoading(false);
        setLimitedReleaseCMARiskyList(response.data.data);
      }
    },
  });

  const getDataCMARiskyList = async () => {
    setIsLoading(true);
    try {
      const response = await LimitedReleaseApi.getDataCMARiskyList(
        page,
        {
          Model_ID: formik.values.Model_ID,
          Season: formik.values.Season,
          Article: formik.values.Article,
          Category: formik.values.Category,
        },
        activeSort
      );

      if (response.data.status === 200) {
        setIsLoading(false);

        if (page === 1) {
          setLimitedReleaseCMARiskyList(response.data.data);
        } else {
          setLimitedReleaseCMARiskyList((prev: any[]) => [
            ...prev,
            ...response.data.data,
          ]);
        }
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDataCMARiskyList();
  }, [page, activeSort, refreshKey]);

  useEffect(() => {
    setPage(1);
    // getDataCMARiskyList();
  }, [activeSort]);

  return (
    <>
      <form
        className={`max-h-[1000px] mb-4 transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-10 lg:grid-cols-2 sm:grid-cols-1 gap-2`}
        onSubmit={formik.handleSubmit}
      >
        <div className="col-span-10 grid grid-cols-10 lg:grid-cols-2 sm:grid-cols-1 gap-2">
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

export default SearchCMARiskyList;
