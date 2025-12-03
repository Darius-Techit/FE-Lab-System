import { useState } from "react";
import Card from "../../../../../components/common/Card";
import SearchTestAssignment from "./components/SearchTestAssignment";
import TableLogSheet from "../FinishedGood/components/Table/TableLogSheet";

import {
  ITestAssignment,
  IMachineCondition,
  TABLE_HEAD_LOG_SHEET1,
  TABLE_HEAD_LOG_SHEET2,
} from "../../../../../interface/TestAssignment";
import MachineNo from "../FinishedGood/components/MachineNo/MachineNo";
import TestAssignment from "./components/TestAssignment/TestAssignment";
import TestDate from "./components/TestDate/TestDate";
import ConfirmTester from "./components/ConfirmTester/ConfirmTester";
import { useAppSelector } from "../../../../../hook/useAppSelector";
import { RootState } from "../../../../../store";
import ETC from "./components/DateETC/ETC";

const FinishedGood = () => {
  const { user } = useAppSelector((state: RootState) => state.authState);
  const [
    machineTestAssignmentFinishedGood,
    setMachineTestAssignmentFinishedGood,
  ] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState<IMachineCondition>({
    Machine_Name: "",
    Machine_No: "",
  });
  const [getChooseRow, setGetChooseRow] = useState<ITestAssignment | any>({});
  const [checkMulti, setCheckMulti] = useState<boolean>(false);

  const [getNameColumn, setGetNameColumn] = useState("");
  const [page, setPage] = useState({ pages: 1, pageSize: 20, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD_LOG_SHEET1[3].state,
    sortOrder: "asc",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [totalPage, setTotalPage] = useState<number>(0);

  return (
    <div>
      <Card>
        <SearchTestAssignment
          page={page}
          dataAssissment={machineTestAssignmentFinishedGood}
          setMachineTestAssignmentFinishedGood={
            setMachineTestAssignmentFinishedGood as any
          }
          setPage={setPage as any}
          currentPage={currentPage}
          activeSort={activeSort}
          refreshKey={refreshKey}
          setRefreshKey={setRefreshKey}
          setIsLoading={setIsLoading}
          machineNameSearch={selectedMachine}
          setCheckMulti={setCheckMulti}
          totalPage={totalPage}
          setTotalPage={setTotalPage}
        />
        <div className="mt-2 flex gap-3">
          <div className="relative w-[15%]">
            <TestAssignment
              setSelectedMachine={setSelectedMachine}
              selectedMachine={selectedMachine}
              setRefreshKey={setRefreshKey}
            />
          </div>
          <div className="relative w-[85%]">
            <TableLogSheet
              header1={TABLE_HEAD_LOG_SHEET1}
              header2={TABLE_HEAD_LOG_SHEET2}
              data={machineTestAssignmentFinishedGood}
              setMachineTestAssignmentFinishedGood={
                setMachineTestAssignmentFinishedGood as any
              }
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
              checkMulti={checkMulti}
              setCheckMulti={setCheckMulti}
            />
          </div>
        </div>
      </Card>

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <MachineNo
            finishedGoodData={getChooseRow}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
          />
        )}

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <TestDate
            finishedGoodData={getChooseRow}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
          />
        )}

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <ETC
            finishedGoodData={getChooseRow}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
          />
        )}

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <ConfirmTester
            finishedGoodData={getChooseRow}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
          />
        )}
    </div>
  );
};

export default FinishedGood;
