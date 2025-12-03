import { useState } from "react";
import Card from "../../../../../components/common/Card";
import Typography from "../../../../../components/common/Typography";
import SearchMachineStatus from "./components/SearchMachineStatus";
import {
  IProductivityReviewFinishGood,
  TABLE_HEAD1,
  TABLE_HEAD2,
} from "../../../../../interface/ProductivityReview";
import TableMachineStatus from "./components/Table/TableMachineStatus";

const Material = () => {
  const [finishedGoodMachineStatusList, setFinishedGoodMachineStatusList] =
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

  return (
    <div className="-mt-5">
      <Card>
        <SearchMachineStatus
          page={page}
          setFinishedGoodMachineStatusList={
            setFinishedGoodMachineStatusList as any
          }
          setPage={setPage as any}
          currentPage={currentPage}
          activeSort={activeSort}
          setIsLoading={setIsLoading}
        />
        <div className="mt-5">
          <div className="relative">
            <TableMachineStatus
              header1={TABLE_HEAD1}
              header2={TABLE_HEAD2}
              data={[]}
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
        </div>
      </Card>
    </div>
  );
};

export default Material;
