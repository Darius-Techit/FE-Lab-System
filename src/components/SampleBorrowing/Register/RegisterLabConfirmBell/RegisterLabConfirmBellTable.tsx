import { useEffect, useRef, useState } from "react";

import useDebouncedCallback from "../../../../hook/useDebouncedCallback";
import TableHeader from "./Table/TableHeader";
import TableBody from "./Table/TableBody";
import LoadingData from "../../../common/LoadingData";
import { RegisterLabConfirmBellTableProps } from "../../../../utils/props/SampleBorrowing";

const RegisterLabConfirmBellTable = ({
  header,
  activeSort,
  setActiveSort,
  setGetChooseRow,
  isLoading,
  setPage,
  data,
  setModal,
}: RegisterLabConfirmBellTableProps) => {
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
  //Scrolling to get data

  return (
    <div className="relative">
      <div ref={tableRef} className="w-full max-h-[300px] overflow-x-auto">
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
      </div>
      {isLoading && <LoadingData />}
    </div>
  );
};

export default RegisterLabConfirmBellTable;
