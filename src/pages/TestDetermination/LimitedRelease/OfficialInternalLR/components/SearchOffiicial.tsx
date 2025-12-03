import { useEffect } from "react";
import { useFormik } from "formik";
import Input from "../../../../../components/common/Input";
import Button from "../../../../../components/common/Button";
import LimitedReleaseApi from "../../../../../api/LimitedRelease/LimitedRelease";
import Select from "../../../../../components/common/Select";

type Props = {
  page: { pages: number; pageSize: number; total: any };
  setLimitedReleaseOfficialLR: (data: Array<any>) => void;
  setPage: (data: Object) => void;
  currentPage: number;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
  refreshKey: number;
  tabName: string;
};

const listReleaseReject = [
  { value: "", name: "" },
  { value: "Reject", name: "Reject" },
  { value: "Release", name: "Release" },
  { value: "To be aligned with LO", name: "To be aligned with LO" },
];

const SearchOffiicial = ({
  page,
  setLimitedReleaseOfficialLR,
  setPage,
  currentPage,
  activeSort,
  setIsLoading,
  refreshKey,
  tabName,
}: Props) => {
  const formik = useFormik({
    initialValues: {
      Ticket_ID: "",
      Release_Type: "",
      Rejected_Test: "",
      Season: "",
      Model_ID: "",
      Article: "",
      Category: "",
      Release_Reject: "",
      Request_Status: "",
    },
    onSubmit: async (data) => {
      setIsLoading(true);

      try {
        const res = await LimitedReleaseApi.getOfficialLRList(
          1,
          page.pageSize,
          {
            ...data,
            Name_Limited_Release: tabName,
          },
          activeSort
        );
        if (res.data.status == 200) {
          setIsLoading(false);
          setLimitedReleaseOfficialLR(res.data.data.machine);
          setPage({
            ...page,
            pages: Number(res.data.data.page),
            pageSize: res.data.data.pageSize,
            total: res.data.data.total,
          });
        }
      } catch (error) { }
    },
  });

  const getOfficialLRList = async () => {
    try {
      const res = await LimitedReleaseApi.getOfficialLRList(
        currentPage,
        page.pageSize,
        {
          Ticket_ID: formik.values.Ticket_ID,
          Release_Type: formik.values.Release_Type,
          Rejected_Test: formik.values.Rejected_Test,
          Season: formik.values.Season,
          Model_ID: formik.values.Model_ID,
          Article: formik.values.Article,
          Category: formik.values.Category,
          Release_Reject: formik.values.Release_Reject,
          Request_Status: formik.values.Request_Status,
          Name_Limited_Release: tabName,
        },
        activeSort
      );
      if (res.data.status === 200) {
        setIsLoading(false);
        setLimitedReleaseOfficialLR(res.data.data.machine);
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
    getOfficialLRList();
  }, [currentPage, activeSort, Number(page.pageSize), refreshKey]);

  return (
    <>
      <form
        className={`max-h-[1000px] mb-4 transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-10 lg:grid-cols-2 sm:grid-cols-1 gap-2`}
        onSubmit={formik.handleSubmit}
      >
        <div className="col-span-10 grid grid-cols-10 lg:grid-cols-2 sm:grid-cols-1 gap-2">
          <div>
            <Input
              label={"Ticket ID"}
              type="text"
              name="Ticket_ID"
              value={formik.values.Ticket_ID}
              onChange={formik.handleChange}
            />
          </div>
          <div>
            <Input
              label={"Released Type"}
              type="text"
              name="Release_Type"
              value={formik.values.Release_Type}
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
            <Select
              label={"Lab Sup. Validation"}
              name="Release_Reject"
              options={listReleaseReject}
              value={formik.values.Release_Reject}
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

export default SearchOffiicial;
