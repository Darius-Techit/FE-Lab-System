import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import { useEffect, useRef, useState } from "react";
import useDebouncedCallback from "../../../../../../../../../../../hook/useDebouncedCallback";
import LoadingData from "../../../../../../../../../../../components/common/LoadingData";
import { TableProps } from "../../../../../../../../../../../utils/props/components/Table";

type Props = {
  header: TableProps[];
  data: Array<Record<string, any>>;
  page: number;
  setPage: (data: any) => void;
  setGetChooseRow?: (data: any) => void;
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  setActiveSort: (data: any) => void;
  isLoading: boolean;
  setOpenModalRow?: (item: boolean) => void;
  setGetNameColumn: (column: string) => void;
};

const TableScroll = ({
  header,
  data,
  setGetChooseRow,
  activeSort,
  setActiveSort,
  isLoading,
  setOpenModalRow,
  page,
  setPage,
  setGetNameColumn,
}: Props) => {
  const [activeRow, setActiveRow] = useState<null | number | undefined>(null);
  const [initialKey, setInitialKey] = useState<number | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  const onActiveRow = (key: number, data: any) => {
    if (initialKey === key) {
      setActiveRow(null);
      if (setGetChooseRow) {
        setGetChooseRow({});
      }
      setInitialKey(null);
    } else {
      setActiveRow(key);
      if (setGetChooseRow) {
        setGetChooseRow(data);
      }

      setInitialKey(key);
    }
  };

  const onActiveRowRight = (key: number, data: any) => {
    if (initialKey === key) {
      setActiveRow(key);
      if (setGetChooseRow) {
        setGetChooseRow(data);
      }
      setInitialKey(key);
    } else {
      setActiveRow(key);
      if (setGetChooseRow) {
        setGetChooseRow(data);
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
    if (setGetChooseRow) {
      setGetChooseRow({});
    }
  }, [page]);

  // useEffect(() => {
  //   if (tableRef.current) {
  //     console.log('first')
  //     tableRef.current.scrollTop = 0;
  //   }
  // }, [data]);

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
              onActiveRowRight={onActiveRowRight}
              setOpenModalRow={setOpenModalRow}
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
