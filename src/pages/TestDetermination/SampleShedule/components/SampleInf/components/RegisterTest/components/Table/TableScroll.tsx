import { TableProps } from "../../../../../../../../../utils/props/components/Table";
import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import { useEffect, useRef, useState } from "react";
import useDebouncedCallback from "../../../../../../../../../hook/useDebouncedCallback";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import { ISampleInf } from "../../../../../../../../../interface/SampleShedule";
import LoadingData from "../../../../../../../../../components/common/LoadingData";

type Props = {
  header: TableProps[];
  sampleInfoData: ISampleInf;
  data: Array<IRegisterTest>;
  setGetChooseRow?: (data: any) => void;
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  setActiveSort: (data: any) => void;
  setClicked?: any;
  setPoints?: any;
  setName?: any;
  setGetNameColumn: (column: string) => void;
  activeRow: null | number | undefined;
  setActiveRow: (row: null | number | undefined) => void;
  page: number;
  setPage: (data: any) => void;
  isLoading: boolean;
  setRefreshKey: (item: any) => void;
};

const TableScroll = ({
  header,
  data,
  setGetChooseRow,
  activeSort,
  setActiveSort,
  setClicked,
  setPoints,
  setName,
  setGetNameColumn,
  activeRow,
  setActiveRow,
  page,
  setPage,
  isLoading,
  setRefreshKey,
}: Props) => {
  const [initialKey, setInitialKey] = useState<number | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  const onActiveRow = (key: number, data: any) => {
    if (initialKey === key) {
      // setActiveRow(null);
      // if (setGetChooseRow) {
      //   setGetChooseRow({});
      // }
      // setInitialKey(null);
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

  const handleSorting = (sortField: string, sortOrder: string): void => {
    setActiveSort({ sortField, sortOrder });
  };
  return (
    <>
      <div className="relative">
        <div ref={tableRef} className="max-h-[550px] overflow-x-auto">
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
              setRefreshKey={setRefreshKey}
            />
          </table>
        </div>
        {isLoading && <LoadingData />}
      </div>
    </>
  );
};

export default TableScroll;
