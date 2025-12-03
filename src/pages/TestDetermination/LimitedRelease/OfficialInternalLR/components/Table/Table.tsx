import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import Pagination from "./Pagination";
import { useEffect, useState } from "react";
import { TableProps } from "../../../../../../utils/props/components/Table";
import LoadingData from "../../../../../../components/common/LoadingData";
import { ILimitedReleaseOfficialLR } from "../../../../../../interface/OfficialLR";

type Props = {
  header: TableProps[];
  data: ILimitedReleaseOfficialLR[];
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
  openModal: boolean;
  setOpenModal: (item: boolean) => void;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
  setClicked?: any;
  setPoints?: any;
  setName?: any;
};

const Table = ({
  header,
  data,
  page,
  setPage,
  currentPage,
  setCurrentPage,
  getChooseRow,
  activeSort,
  setActiveSort,
  isLoading,
  openModal,
  setOpenModal,
  setGetNameColumn,
  setClicked,
  setPoints,
  setName,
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

  const onActiveRowRight = (key: number, data: any) => {
    if (initialKey === key) {
      setActiveRow(key);
      if (getChooseRow) {
        setOpenModal(!openModal);
        getChooseRow(data);
      }
      setInitialKey(key);
    } else {
      setOpenModal(!openModal);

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
              header={header}
              activeSort={activeSort}
              handleSorting={handleSorting}
            />
            <TableBody
              header={header}
              data={data}
              activeRow={activeRow}
              onActiveRow={onActiveRow}
              onActiveRowRight={onActiveRowRight}
              setGetNameColumn={setGetNameColumn}
              setPoints={setPoints}
              setClicked={setClicked}
              setName={setName}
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

export default Table;
