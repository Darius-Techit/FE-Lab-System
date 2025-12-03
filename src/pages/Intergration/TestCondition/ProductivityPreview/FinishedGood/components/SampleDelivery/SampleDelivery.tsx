import TableSampleDelivery from "./components/Table/TableSampleDelivery";
import {
  IProductivityReviewFinishGood,
  TABLE_HEAD1,
  TABLE_HEAD2,
} from "../../../../../../../interface/ProductivityReview";
import { useEffect, useState } from "react";

import Typography from "../../../../../../../components/common/Typography";
import ProductivityReviewApi from "../../../../../../../api/ProductivityReview/ProductivityReview";
import SampleDeliveryInfo from "./components/SampleDeliveryInfo/SampleDeliveryInfo";

const SampleDelivery = () => {
  const [finishedGoodSampleDeliveryList, setFinishedGoodSampleDeliveryList] =
    useState([]);

  const [getChooseRow, setGetChooseRow] = useState<
    IProductivityReviewFinishGood | any
  >({});
  const [page, setPage] = useState({ pages: 1, pageSize: 50, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD1[0].state,
    sortOrder: "asc",
  });
  const [isLoading, setIsLoading] = useState(false);

  const getFinishedGoodSampleDeliveryList = async () => {
    setIsLoading(true);

    try {
      const res = await ProductivityReviewApi.getFinishedGoodSampleDeliveryList(
        currentPage,
        page.pageSize,
        {
          Machine_Name: "",
        },
        activeSort
      );
      if (res.data.status === 200) {
        setIsLoading(false);
        setFinishedGoodSampleDeliveryList(res.data.data.machine);
        setPage({
          ...page,
          pages: Number(res.data.data.page),
          pageSize: res.data.data.pageSize,
          total: res.data.data.total,
        });
      }
    } catch (error: any) {}
  };

  useEffect(() => {
    getFinishedGoodSampleDeliveryList();
  }, [currentPage, activeSort, Number(page.pageSize)]);

  return (
    <>
      <Typography
        name={"Sample Delivery"}
        className={
          "text-2xl font-bold subpixel-antialiased tracking-wider mb-2 -mt-7"
        }
      />
      {/* <div className="flex gap-3">
        <div className="relative w-6/12">
          <TableSampleDelivery
            header1={TABLE_HEAD1}
            header2={TABLE_HEAD2}
            data={finishedGoodSampleDeliveryList}
            page={page}
            setPage={setPage as any}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            getChooseRow={setGetChooseRow}
            activeSort={activeSort}
            setActiveSort={setActiveSort}
            isLoading={isLoading}
          />
        </div>
        <div className="relative w-6/12">
          <SampleDeliveryInfo data={getChooseRow as IProductivityReviewFinishGood} />
        </div>
      </div> */}
    </>
  );
};

export default SampleDelivery;
