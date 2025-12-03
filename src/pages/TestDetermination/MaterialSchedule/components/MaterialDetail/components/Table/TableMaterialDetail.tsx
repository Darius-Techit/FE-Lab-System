import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import Pagination from "./Pagination";
import { useEffect, useState } from "react";
import LoadingData from "../../../../../../../components/common/LoadingData";
import { TableProps } from "../../../../../../../utils/props/components/Table";

type Props = {
  header1: TableProps[];
  header2: TableProps[];

  data: Array<Record<string, any>>;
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
};

const TableMaterialDetail = ({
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
}: Props) => {
  const [activeRow, setActiveRow] = useState<null | number | undefined>(null);
  const [initialKey, setInitialKey] = useState<number | null>(null);

  const onActiveRow = (key: number, data: any) => {
    if (initialKey === key) {
      // setActiveRow(key);
      // if (getChooseRow) {
      //   getChooseRow(data);
      // }
      // setInitialKey(key);

      setActiveRow(null);
      if (getChooseRow) {
        getChooseRow({});
      }
      setInitialKey(null);
    } else {
      setActiveRow(key);
      if (getChooseRow) {
        getChooseRow(data);
      }

      setInitialKey(key);
    }
  };

  const onActiveRowRight = (key: number, data: any) => {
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
            />
            <TableBody
              headerRow1={header1}
              headerRow2={header2}
              data={data}
              activeRow={activeRow}
              onActiveRow={onActiveRow}
              onActiveRowRight={onActiveRowRight}
              setOpenModalRow={setOpenModalRow}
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

export default TableMaterialDetail;
