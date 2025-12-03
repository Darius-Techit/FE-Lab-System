import { useEffect, useRef, useState } from "react";

import TableHeader from "./RegisterTable/TableHeader";
import TableBody from "./RegisterTable/TableBody";
import LoadingData from "../../common/LoadingData";
import useDebouncedCallback from "../../../hook/useDebouncedCallback";
import { RegisterTableProps } from "../../../utils/props/SampleBorrowing";
import TableFooter from "./RegisterTable/TableFooter";

const RegisterTable = ({
  header,
  activeSort,
  setActiveSort,
  setGetChooseRow,
  isLoading,
  setPage,
  data,
  total,
  setModal,
}: RegisterTableProps) => {
  const tableRef = useRef<HTMLDivElement>(null);
  const [activeRow, setActiveRow] = useState<null | number | undefined>(null);
  const [initialKey, setInitialKey] = useState<number | null>(null);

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

  const handleSorting = (sortField: string, sortOrder: string): void => {
    setActiveSort({ sortField, sortOrder });
  };

  //Scrolling to get data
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
    setInitialKey(null);
  }, [data]);
  //Scrolling to get data

  return (
    <div className="relative">
      <div ref={tableRef} className="max-h-[350px] overflow-x-auto">
        <table className="w-full min-w-max text-left mb-3">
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
            setModal={setModal}
          />
          <TableFooter header={header} total={total} />
        </table>
      </div>
      {isLoading && <LoadingData />}
    </div>
  );
};

export default RegisterTable;
