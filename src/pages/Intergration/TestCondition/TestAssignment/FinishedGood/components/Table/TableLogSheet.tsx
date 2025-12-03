import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import Pagination from "./Pagination";
import { useEffect, useState } from "react";
import { TableProps } from "../../../../../../../utils/props/components/Table";
import LoadingData from "../../../../../../../components/common/LoadingData";
import { ITestAssignment } from "../../../../../../../interface/TestAssignment";

type Props = {
  header1: TableProps[];
  header2: TableProps[];

  data: ITestAssignment[];

  page: {
    pages: number;
    pageSize: number;
    total: number | null;
  };
  setPage: (page: {
    pages: number;
    pageSize: number;
    total: number | null;
  }) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  getChooseRow?: (data: any) => void;
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  setActiveSort: (data: any) => void;
  isLoading: boolean;
  setOpenModalRow?: (item: boolean) => void;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
  setMachineTestAssignmentFinishedGood: (data: Array<any>) => void;
  checkMulti: boolean;
  setCheckMulti: (item: boolean) => void;
};

const TableLogSheet = ({
  header1,
  header2,
  data,
  page,
  setPage,
  currentPage,
  setCurrentPage,
  getChooseRow,
  activeSort,
  setActiveSort,
  isLoading,
  setOpenModalRow,
  setGetNameColumn,
  setRefreshKey,
  setMachineTestAssignmentFinishedGood,
  checkMulti,
  setCheckMulti,
}: Props) => {
  const [activeRow, setActiveRow] = useState<null | number | undefined>(null);
  const [initialKey, setInitialKey] = useState<number | null>(null);

  const onActiveRow = (key: number, data: any) => {
    if (initialKey === key) {
      setActiveRow(key);
      if (getChooseRow) {
        getChooseRow(data);
      }
      setInitialKey(key);
    } else {
      setActiveRow(key);
      if (getChooseRow) {
        getChooseRow(data);
      }
      setInitialKey(key);
    }
  };

  useEffect(() => {
    setActiveRow(null);
    if (getChooseRow) {
      getChooseRow({});
    }
  }, [page]);

  const handleSorting = (sortField: string, sortOrder: string): void => {
    setActiveSort({ sortField, sortOrder });
  };

  return (
    <>
      <div className="relative">
        <div className="max-h-[400px] overflow-x-auto">
          <table className="w-full min-w-max text-left mb-3 ">
            <TableHeader
              headerRow1={header1}
              headerRow2={header2}
              activeSort={activeSort}
              handleSorting={handleSorting}
              checkMulti={checkMulti}
              setCheckMulti={setCheckMulti}
              data={data}
              setMachineTestAssignmentFinishedGood={
                setMachineTestAssignmentFinishedGood as any
              }
            />
            <TableBody
              headerRow1={header1}
              headerRow2={header2}
              data={data}
              activeRow={activeRow}
              onActiveRow={onActiveRow}
              setOpenModalRow={setOpenModalRow}
              setGetNameColumn={setGetNameColumn}
              setRefreshKey={setRefreshKey}
              setMachineTestAssignmentFinishedGood={
                setMachineTestAssignmentFinishedGood as any
              }
            />
          </table>
        </div>
        {isLoading && <LoadingData />}
      </div>
      <Pagination
        page={page}
        setPage={setPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </>
  );
};

export default TableLogSheet;
