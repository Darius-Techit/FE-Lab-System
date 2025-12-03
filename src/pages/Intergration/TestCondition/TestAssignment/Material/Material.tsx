import { useState } from "react";
import Card from "../../../../../components/common/Card";

import {
  ITestAssignment,
  TABLE_HEAD_LOG_SHEET1,
  TABLE_HEAD_LOG_SHEET2,
} from "../../../../../interface/TestAssignment";
import { useAppSelector } from "../../../../../hook/useAppSelector";
import { RootState } from "../../../../../store";
import TestAssissment from "./components/TestAssignment/TestAssignment";
import SearchLogSheet from "./components/SearchLogSheet";
import TableLogSheet from "./components/Table/TableLogSheet";

const Material = () => {
  const [machineLogSheetMaterial, setMachineLogSheetMaterial] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState("");
  const [getChooseRow, setGetChooseRow] = useState<ITestAssignment | any>({});
  const [getNameColumn, setGetNameColumn] = useState("");
  const [page, setPage] = useState({ pages: 1, pageSize: 50, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD_LOG_SHEET1[0].state,
    sortOrder: "asc",
  });
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAppSelector((state: RootState) => state.authState);
  return (
    <div>
      <Card>
        <SearchLogSheet
          page={page}
          setMachineLogSheetMaterial={setMachineLogSheetMaterial as any}
          setPage={setPage as any}
          currentPage={currentPage}
          activeSort={activeSort}
          refreshKey={refreshKey}
          setIsLoading={setIsLoading}
          machineNameSearch={selectedMachine}
        />
        <div className="mt-5 flex">
          <TestAssissment
            setSelectedMachine={setSelectedMachine}
            selectedMachine={selectedMachine}
            setRefreshKey={setRefreshKey}
          />
          <div className="relative w-[85%]">
            <TableLogSheet
              header1={TABLE_HEAD_LOG_SHEET1}
              header2={TABLE_HEAD_LOG_SHEET2}
              data={[]}
              page={page}
              setPage={setPage as any}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              getChooseRow={setGetChooseRow}
              activeSort={activeSort}
              setActiveSort={setActiveSort}
              isLoading={isLoading}
              setGetNameColumn={setGetNameColumn}
              setRefreshKey={setRefreshKey}
            />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Material;
