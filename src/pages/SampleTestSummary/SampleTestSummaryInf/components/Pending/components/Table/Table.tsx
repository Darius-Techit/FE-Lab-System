import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import { useState } from "react";
import { TableProps } from "../../../../../../../utils/props/components/Table";

type Props = {
  header: TableProps[];
  data: Array<Record<string, any>>;
  getChooseRow?: (data: any) => void;
  setOpenModalRow?: (item: boolean) => void;
  isLoading: boolean;
};

const Table = ({
  header,
  data,
  getChooseRow,
  setOpenModalRow,
  isLoading,
}: Props) => {
  const [activeRow, setActiveRow] = useState<null | number | undefined>(null);
  const [initialKey, setInitialKey] = useState<number | null>(null);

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

  return (
    <>
      <div className="relative">
        <div className="max-h-[400px] overflow-x-auto">
          <table className="w-full min-w-max text-left mb-3 ">
            <TableHeader header={header} />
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
    </>
  );
};

export default Table;
