import { useFormik } from "formik";
import Input from "../../../../../components/common/Input";
import Button from "../../../../../components/common/Button";
import { useEffect } from "react";
import { ILimitedReleaseFactoryDisclaimer } from "../../../../../interface/FactoryDisclaimer";
import LimitedReleaseApi from "../../../../../api/LimitedRelease/LimitedRelease";

type Props = {
  setLimitedReleaseFactoryDisclaimer: (
    data: ILimitedReleaseFactoryDisclaimer | any
  ) => void;
  page: number;
  setPage: (data: Object) => void;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
  refreshKey: number;
  setRefreshKey: (item: any) => void;
};

const SearchFactoryDisclaimer = ({
  page,
  setPage,
  setLimitedReleaseFactoryDisclaimer,
  activeSort,
  setIsLoading,
  refreshKey,
}: Props) => {
  const formik = useFormik({
    initialValues: {
      FD_No: "",
      Season: "",
      Model_ID: "",
      Article: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);
      const response = await LimitedReleaseApi.getFactoryDisclaimerList(
        1,
        {
          ...data,
        },
        activeSort
      );

      if (response.data.status === 200) {
        setIsLoading(false);
        setLimitedReleaseFactoryDisclaimer(response.data.data);
      }
    },
  });

  const getFactoryDisclaimerList = async () => {
    setIsLoading(true);
    try {
      const response = await LimitedReleaseApi.getFactoryDisclaimerList(
        page,
        {
          FD_No: formik.values.FD_No,
          Model_ID: formik.values.Model_ID,
          Season: formik.values.Season,
          Article: formik.values.Article,
        },
        activeSort
      );

      if (response.data.status === 200) {
        setIsLoading(false);

        if (page === 1) {
          setLimitedReleaseFactoryDisclaimer(response.data.data);
        } else {
          setLimitedReleaseFactoryDisclaimer((prev: any[]) => [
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
    getFactoryDisclaimerList();
  }, [page, activeSort, refreshKey]);

  useEffect(() => {
    setPage(1);
    // getFactoryDisclaimerList();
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
              label={"FD No"}
              type="text"
              name="FD_No"
              value={formik.values.FD_No}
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

export default SearchFactoryDisclaimer;
