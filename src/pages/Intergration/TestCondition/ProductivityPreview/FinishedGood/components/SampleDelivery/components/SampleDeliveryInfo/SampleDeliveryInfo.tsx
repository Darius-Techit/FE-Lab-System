import { useEffect, useState } from "react";
import ProductivityReviewApi from "../../../../../../../../../api/ProductivityReview/ProductivityReview";
import {
  IProductivityReviewFinishGood,
  TABLE_HEAD_DETAILS1,
} from "../../../../../../../../../interface/ProductivityReview";
import TableSampleDeliveryInfo from "./Table/TableSampleDeliveryInfo";

type Props = {
  finishedGoodSampleDeliveryList: IProductivityReviewFinishGood;
  data: IProductivityReviewFinishGood;
  date_to: string;
  date_from: string;
  selectedMachine: string;
};

const SampleDeliveryInfo = ({
  data,
  date_to,
  date_from,
  selectedMachine,
  finishedGoodSampleDeliveryList,
}: Props) => {
  const [finishedGoodSampleDeliveryInfo, setFinishedGoodSampleDeliveryInfo] =
    useState([]);

  const [page, setPage] = useState({ pages: 1, pageSize: 50, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD_DETAILS1[0].state,
    sortOrder: "asc",
  });
  const [isLoading, setIsLoading] = useState(false);
  const getFinishedGoodSampleDeliveryInfo = async () => {
    setIsLoading(true);

    try {
      const res = await ProductivityReviewApi.getFinishedGoodSampleDeliveryInfo(
        currentPage,
        page.pageSize,
        {
          Machine_Name: data.Machine_Name ? data.Machine_Name : selectedMachine,
          Method_Name: data.Method_Name,
          Date_To: date_to,
          Date_From: date_from,
        },
        activeSort
      );
      if (res.data.status === 200) {
        setIsLoading(false);
        setFinishedGoodSampleDeliveryInfo(res.data.data.machine);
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
    getFinishedGoodSampleDeliveryInfo();
  }, [
    currentPage,
    activeSort,
    Number(page.pageSize),
    data,
    finishedGoodSampleDeliveryList,
  ]);

  return (
    <div>
      <TableSampleDeliveryInfo
        header={TABLE_HEAD_DETAILS1}
        data={finishedGoodSampleDeliveryInfo}
        page={page}
        setPage={setPage as any}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        activeSort={activeSort}
        setActiveSort={setActiveSort}
        isLoading={isLoading}
      />
    </div>
  );
};

export default SampleDeliveryInfo;
