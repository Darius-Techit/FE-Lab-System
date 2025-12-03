import { useEffect, useState } from "react";
import {
  IProductivityReviewFinishGood,
  TABLE_HEAD_DETAILS2,
} from "../../../../../../../../../interface/ProductivityReview";

import ProductivityReviewApi from "../../../../../../../../../api/ProductivityReview/ProductivityReview";
import TableInfo from "./components/TableInfo/TableInfo";

type Props = {
  finishedGoodSpecimenQuantityList: IProductivityReviewFinishGood;
  data: IProductivityReviewFinishGood;
  date_to: string;
  date_from: string;
  selectedMachine: string;
  model_name: string;
  article: string;
  category: string;
  status: string;
  lab_no: string;
};

const SpecimenQuantityDetail = ({
  finishedGoodSpecimenQuantityList,
  data,
  date_to,
  date_from,
  selectedMachine,
  model_name,
  article,
  category,
  status,
  lab_no,
}: Props) => {
  const [
    finishedGoodSpecimenQuantityInfo,
    setFinishedGoodSpecimenQuantityInfo,
  ] = useState([]);

  const [page, setPage] = useState({ pages: 1, pageSize: 50, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD_DETAILS2[0].state,
    sortOrder: "asc",
  });
  const [isLoading, setIsLoading] = useState(false);

  const getFinishedGoodSpecimenQuantityInfo = async () => {
    setIsLoading(true);

    try {
      const res = await ProductivityReviewApi.getFinishedGoodSpecimenQuantityInfo(
        currentPage,
        page.pageSize,
        {
          Machine_Name: data.Machine_Name ? data.Machine_Name : selectedMachine,
          Date_To: date_to,
          Date_From: date_from,
          Method_Name: data.Method_Name,
          Model_Name: model_name,
          Article: article,
          Category: category,
          Status: status,
          Lab_No: lab_no,
        },
        activeSort
      );
      if (res.data.status === 200) {
        setIsLoading(false);
        setFinishedGoodSpecimenQuantityInfo(res.data.data.machine);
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
    getFinishedGoodSpecimenQuantityInfo();
  }, [
    currentPage,
    activeSort,
    Number(page.pageSize),
    data,
    finishedGoodSpecimenQuantityList,
  ]);

  return (
    <>
      <TableInfo
        header={TABLE_HEAD_DETAILS2}
        data={finishedGoodSpecimenQuantityInfo}
        page={page}
        setPage={setPage as any}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        activeSort={activeSort}
        setActiveSort={setActiveSort}
        isLoading={isLoading}
      />
    </>
  );
};

export default SpecimenQuantityDetail;
