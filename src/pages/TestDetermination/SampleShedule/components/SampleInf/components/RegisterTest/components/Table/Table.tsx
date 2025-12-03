import { useEffect, useState } from "react";

import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import { TableProps } from "../../../../../../../../../utils/props/components/Table";

import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import { ISampleInf } from "../../../../../../../../../interface/SampleShedule";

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
};

const Table = ({
  header,
  sampleInfoData,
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
}: Props) => {
  const [initialKey, setInitialKey] = useState<number | null>(null);
  // console.log(data);
  const onActiveRow = (key: number, data: any) => {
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

  useEffect(() => {
    setActiveRow(null);
    if (setGetChooseRow) {
      setGetChooseRow({});
    }
  }, [sampleInfoData]);

  const handleSorting = (sortField: string, sortOrder: string): void => {
    setActiveSort({ sortField, sortOrder });
  };

  return (
    <div className="relative">
      <div className="overflow-auto">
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
          />
        </table>
      </div>
    </div>
  );
};

export default Table;
