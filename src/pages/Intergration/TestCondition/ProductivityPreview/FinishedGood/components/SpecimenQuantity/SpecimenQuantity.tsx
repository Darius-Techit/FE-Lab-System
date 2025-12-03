import { useEffect, useState } from "react";

import {
  IProductivityReviewFinishGood,
  TABLE_HEAD_SPEC,
  TABLE_HEAD_SPECS,
} from "../../../../../../../interface/ProductivityReview";
import TableSpecimen from "./components/TableSpecimen/TableSpecimen";
import Typography from "../../../../../../../components/common/Typography";
import ProductivityReviewApi from "../../../../../../../api/ProductivityReview/ProductivityReview";
import SpecimenQuantityDetail from "./components/SpecimenQuantityDetail/SpecimenQuantityDetail";

type Props = {
  finishedGoodSampleDeliveryList: IProductivityReviewFinishGood;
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

const SpecimenQuantity = ({
  date_to,
  date_from,
  selectedMachine,
  model_name,
  article,
  category,
  status,
  lab_no,
  data,
  finishedGoodSampleDeliveryList,
}: Props) => {
  const [
    finishedGoodSpecimenQuantityList,
    setFinishedGoodSpecimenQuantityList,
  ] = useState([]);

  const [getChooseRow, setGetChooseRow] = useState<
    IProductivityReviewFinishGood | any
  >({});
  const [page, setPage] = useState({ pages: 1, pageSize: 50, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD_SPEC[0].state,
    sortOrder: "asc",
  });
  const [isLoading, setIsLoading] = useState(false);

  const getFinishedGoodSpecimenQuantityList = async () => {
    setIsLoading(true);

    try {
      const res =
        await ProductivityReviewApi.getFinishedGoodSpecimenQuantityList(
          currentPage,
          page.pageSize,
          {
            Machine_Name: data.Machine_Name
              ? data.Machine_Name
              : selectedMachine,
            Date_To: date_to,
            Date_From: date_from,
            Method_Name: data.Method_Name,
          },
          activeSort
        );
      if (res.data.status === 200) {
        setIsLoading(false);
        setFinishedGoodSpecimenQuantityList(res.data.data.machine);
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
    getFinishedGoodSpecimenQuantityList();
  }, [
    currentPage,
    activeSort,
    Number(page.pageSize),
    data,
    finishedGoodSampleDeliveryList,
  ]);

  return (
    <>
      <Typography
        name={"Test Performance Overview"}
        className={
          "text-2xl font-bold subpixel-antialiased tracking-wider mb-2 mt-5"
        }
      />
      <div className="flex gap-3">
        <div className="relative w-6/12">
          <TableSpecimen
            header1={TABLE_HEAD_SPEC}
            header2={TABLE_HEAD_SPECS}
            data={finishedGoodSpecimenQuantityList}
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
          <SpecimenQuantityDetail
            data={getChooseRow as IProductivityReviewFinishGood}
            finishedGoodSpecimenQuantityList={
              finishedGoodSpecimenQuantityList as IProductivityReviewFinishGood
            }
            selectedMachine={selectedMachine}
            date_to={date_to}
            date_from={date_from}
            model_name={model_name}
            article={article}
            category={category}
            status={status}
            lab_no={lab_no}
          />
        </div>
      </div>
    </>
  );
};

export default SpecimenQuantity;
