import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import { useEffect, useRef, useState } from "react";
import { TableProps } from "../../../../../../../../../utils/props/components/Table";
import LoadingData from "../../../../../../../../../components/common/LoadingData";
import useDebouncedCallback from "../../../../../../../../../hook/useDebouncedCallback";

type Props = {
  header1: TableProps[];
  header2: TableProps[];

  data: Array<Record<string, any>>;
  page: number;
  setPage: (data: any) => void;

  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  setActiveSort: (data: any) => void;
  isLoading: boolean;
  setOpenModalRow?: (item: boolean) => void;
};

const TableSampleDelivery = ({
  header1,
  header2,
  data,
  page,
  setPage,
  activeSort,
  setActiveSort,
  isLoading,
  setOpenModalRow,
}: Props) => {
  const [activeRow, setActiveRow] = useState<null | number | undefined>(null);
  const [initialKey, setInitialKey] = useState<number | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  const onActiveRow = (key: number, data: any) => {
    if (initialKey === key) {
      setActiveRow(key);

      setInitialKey(key);

      setActiveRow(null);

      setInitialKey(null);
    } else {
      setActiveRow(key);

      setInitialKey(key);
    }
  };

  const onActiveRowRight = (key: number, data: any) => {
    if (initialKey === key) {
      setActiveRow(key);

      setInitialKey(key);
    } else {
      setActiveRow(key);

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
  }, [page, isLoading]);

  const handleSorting = (sortField: string, sortOrder: string): void => {
    setActiveSort({ sortField, sortOrder });
  };
  return (
    <>
      <div className="relative">
        <div ref={tableRef} className="max-h-[400px] overflow-x-auto">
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
    </>
  );
};

export default TableSampleDelivery;
