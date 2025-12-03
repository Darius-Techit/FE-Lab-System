import { useEffect, useRef, useState } from "react";
import { BISTableProps } from "../../../../utils/props/NationalMetrologyAccrediationBIS";
import useDebouncedCallback from "../../../../hook/useDebouncedCallback";
import BISTableHeader from "./BISTable/BISTableHeader";
import BISTableBody from "./BISTable/BISTableBody";

const BISTable = ({
  header,
  activeSort,
  setActiveSort,
  setGetChooseRow,
  isLoading,
  setPage,
  data,
  setClickColumn,
  refreshKey,
}: BISTableProps) => {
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

  const handleSorting = (sortField: string, sortOrder: string): void => {
    setActiveSort({ sortField, sortOrder });
  };

  // SCROLLING TO GET DATA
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
    if (refreshKey) {
      setActiveRow(null);
      if (setGetChooseRow) {
        setGetChooseRow({});
      }
      setInitialKey(null);
    }
  }, [refreshKey]);
  // SCROLLING TO GET DATA

  return (
    <div className="relative">
      <div ref={tableRef} className="max-h-[550px] overflow-x-auto">
        <table className="w-full min-w-max text-left mb-3">
          <BISTableHeader
            header={header}
            activeSort={activeSort}
            handleSorting={handleSorting}
          />
          <BISTableBody
            header={header}
            data={data}
            activeRow={activeRow}
            onActiveRow={onActiveRow}
            setClickColumn={setClickColumn}
          />
        </table>
      </div>
    </div>
  );
};

export default BISTable;
