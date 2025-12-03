import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import Pagination from "./Pagination";
import { useEffect, useRef, useState } from "react";
import { TableProps } from "../../../../../../utils/props/components/Table";
import LoadingData from "../../../../../../components/common/LoadingData";
import { ILimitedReleaseCMARiskyList } from "../../../../../../interface/CMARiskyList";
import useDebouncedCallback from "../../../../../../hook/useDebouncedCallback";

type Props = {
  header: TableProps[];
  data: ILimitedReleaseCMARiskyList[];
  page: number;
  setPage: (data: Object) => void;
  getChooseRow?: (data: any) => void;
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  setActiveSort: (data: any) => void;
  isLoading: boolean;
  openModal: boolean;
  setOpenModal: (item: boolean) => void;
  setRefreshKey: (item: any) => void;
  setClicked?: any;
  setPoints?: any;
  setName?: any;
  setGetNameColumn: (column: string) => void;
};

const Table = ({
  header,
  data,
  page,
  setPage,
  getChooseRow,
  activeSort,
  setActiveSort,
  isLoading,
  setClicked,
  setPoints,
  setName,
  setGetNameColumn
}: Props) => {
  const [activeRow, setActiveRow] = useState<null | number | undefined>(null);
  const [initialKey, setInitialKey] = useState<number | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);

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

  const handleScroll = () => {
    if (tableRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = tableRef.current;
      if (scrollTop + clientHeight >= scrollHeight - 200 && !isLoading) {
        setPage((prev: any) => prev + 1);
      }
    }
  };

  const debounceLog = useDebouncedCallback(async () => {
    handleScroll();
  }, 500);

  useEffect(() => {
    const tableElement = tableRef.current;

    if (tableElement) {
      tableElement.addEventListener("scroll", debounceLog);
    }
    return () => {
      if (tableElement) {
        tableElement.removeEventListener("scroll", debounceLog);
      }
    };
  }, [isLoading]);

  useEffect(() => {
    setActiveRow(null);
    if (getChooseRow) {
      getChooseRow({});
    }
  }, [page, isLoading]);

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
              setPoints={setPoints}
              setClicked={setClicked}
              setName={setName}
              setGetNameColumn={setGetNameColumn}
            />
          </table>
        </div>
        {isLoading && <LoadingData />}
      </div>

    </>
  );
};

export default Table;
