import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import { useEffect, useRef, useState } from "react";
import useDebouncedCallback from "../../../../../../../../../../../../../hook/useDebouncedCallback";
import { TableProps } from "../../../../../../../../../../../../../utils/props/components/Table";
import LoadingData from "../../../../../../../../../../../../../components/common/LoadingData";

type Props = {
  header: TableProps[];
  data: Array<Record<string, any>>;
  page: number;
  setPage: (data: any) => void;
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  setActiveSort: (data: any) => void;
  isLoading: boolean;
  setClicked?: any;
  setPoints?: any;
  setName?: any;
};

const TableScroll = ({
  header,
  data,
  activeSort,
  setActiveSort,
  isLoading,
  setPage,
  setClicked,
  setPoints,
  setName,
}: Props) => {
  const [activeRow, setActiveRow] = useState<null | number | undefined>(null);
  const [initialKey, setInitialKey] = useState<number | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  const onActiveRow = (key: number, data: any) => {
    if (initialKey === key) {
      setActiveRow(null);

      setInitialKey(null);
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

  const handleSorting = (sortField: string, sortOrder: string): void => {
    setActiveSort({ sortField, sortOrder });
  };
  return (
    <>
      <div className="relative">
        <div ref={tableRef} className="max-h-[400px] overflow-x-auto">
          <table className="w-full min-w-max text-left mb-3 ">
            <TableHeader
              header={header}
              activeSort={activeSort}
              handleSorting={handleSorting}
            />
            <TableBody
              header={header}
              data={data as any}
              activeRow={activeRow}
              onActiveRow={onActiveRow}
              setClicked={setClicked}
              setPoints={setPoints}
              setName={setName}
            />
          </table>
        </div>
        {isLoading && <LoadingData />}
      </div>
    </>
  );
};

export default TableScroll;
