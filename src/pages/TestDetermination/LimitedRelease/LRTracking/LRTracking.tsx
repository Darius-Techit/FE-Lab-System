import { useState } from "react";
import SearchInternal from "./components/SearchLRTracking";
import {
  ILimitedReleaseLRTracking,
  TABLE_HEAD,
} from "../../../../interface/LRTracking";
import Table from "../../../../components/Table/Table";

const LRTracking = () => {
  const [limitedReleaseLRTracking, setLimitedReleaseLRTracking] = useState([]);
  const [getChooseRow, setGetChooseRow] = useState<
    ILimitedReleaseLRTracking | any
  >({});
  const [page, setPage] = useState({ pages: 1, pageSize: 50, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD[0].state,
    sortOrder: "asc",
  });
  const [isLoading, setIsLoading] = useState(false);
  return (
    <div>
      <SearchInternal
        page={page}
        setMachineLogSheetFinishedGood={setLimitedReleaseLRTracking as any}
        setPage={setPage as any}
        currentPage={currentPage}
        activeSort={activeSort}
        refreshKey={refreshKey}
        setIsLoading={setIsLoading}
      />
      <Table
        header={TABLE_HEAD}
        data={limitedReleaseLRTracking}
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
  );
};

export default LRTracking;
