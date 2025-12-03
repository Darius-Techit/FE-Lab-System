import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import { useEffect, useRef, useState } from "react";
import useDebouncedCallback from "../../../../../hook/useDebouncedCallback";
import { ISampleTestSummary } from "../../../../../interface/SampleTestSummary";
import { TableProps } from "../../../../../utils/props/components/Table";
import LoadingData from "../../../../../components/common/LoadingData";

type Props = {
  header1: TableProps[];
  header2: TableProps[];
  header3: TableProps[];
  sampleTestSummaryData: ISampleTestSummary;
  getChooseRow?: (data: any) => void;

  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  setActiveSort: (data: any) => void;
  setGetNameColumn: (column: string) => void;
  activeRow: null | number | undefined;
  setActiveRow: (row: null | number | undefined) => void;
  page: number;
  setPage: (data: any) => void;
  isLoading: boolean;
};

const TableScroll = ({
  header1,
  header2,
  header3,
  sampleTestSummaryData,
  getChooseRow,
  activeSort,
  setActiveSort,
  setGetNameColumn,
  activeRow,
  setActiveRow,
  page,
  setPage,
  isLoading,
}: Props) => {
  const [initialKey, setInitialKey] = useState<number | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  const onActiveRow = (key: number, data: any) => {
    if (initialKey === key) {
      // setActiveRow(null);
      // if (getChooseRow) {
      //   getChooseRow({});
      // }
      // setInitialKey(null);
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
      if (scrollTop + clientHeight >= scrollHeight - 100 && !isLoading) {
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
        <div ref={tableRef} className="max-h-[400px] overflow-x-auto">
          <table className="w-full min-w-max text-left mb-3 ">
            <TableHeader
              header1={header1}
              header2={header2}
              header3={header3}
              activeSort={activeSort}
              handleSorting={handleSorting}
            />
            <TableBody
              header1={header1}
              header2={header2}
              header3={header3}
              data={sampleTestSummaryData as any}
              activeRow={activeRow}
              onActiveRow={onActiveRow}
              onActiveRowRight={onActiveRowRight}
              setGetNameColumn={setGetNameColumn}
            />
          </table>
        </div>
        {isLoading && <LoadingData />}
      </div>
    </>
  );
};

export default TableScroll;
