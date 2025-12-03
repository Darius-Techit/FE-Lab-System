import { useEffect, useRef, useState } from "react";
import { UserManagementTableProps } from "../../../utils/props/UserManagement";
import useDebouncedCallback from "../../../hook/useDebouncedCallback";
import TableHeader from "./UserManagementTable/TableHeader";
import TableBody from "./UserManagementTable/TableBody";

const UserManagementTable = ({
  header,
  data,
  getChooseRow,
  activeSort,
  setActiveSort,
  isLoading,
  setOpenModalRow,
  page,
  setPage,
}: UserManagementTableProps) => {
  const [activeRow, setActiveRow] = useState<null | number | undefined>(null);
  const [initialKey, setInitialKey] = useState<number | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  const onActiveRow = (key: number, data: any) => {
    if (initialKey === key) {
      setActiveRow(null);
      if (getChooseRow) {
        getChooseRow({});
      }
      setInitialKey(null);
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
    <div className="relative">
      <div ref={tableRef} className="max-h-[500px] overflow-x-auto">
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
            setOpenModalRow={setOpenModalRow}
          />
        </table>
      </div>
    </div>
  );
};

export default UserManagementTable;
