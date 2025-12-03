import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { TableProps } from "../../../../../../../utils/props/components/Table";
import CheckBox from "../CheckBox";
import { ITestAssignment } from "../../../../../../../interface/TestAssignment";
import React from "react";

type TableHeaderProps = {
  headerRow1: TableProps[];
  headerRow2: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
  checkMulti: boolean;
  setCheckMulti: (item: boolean) => void;
  data: ITestAssignment[];
  setMachineTestAssignmentFinishedGood: (data: Array<any>) => void;
};

const TableHeader = ({
  headerRow1,
  headerRow2,
  activeSort,
  handleSorting,
  checkMulti,
  setCheckMulti,
  data,
  setMachineTestAssignmentFinishedGood,
}: TableHeaderProps) => {
  const renderSortIcon = (item: TableProps) =>
    item.state !== "Action" && (
      <div className="flex flex-col ml-1">
        <MdKeyboardArrowUp
          className={`cursor-pointer ${
            activeSort.sortField === item.state &&
            activeSort.sortOrder === "asc"
              ? "text-stone-700"
              : ""
          }`}
          onClick={() => handleSorting(item.state, "asc")}
        />
        <MdKeyboardArrowDown
          className={`cursor-pointer ${
            activeSort.sortField === item.state &&
            activeSort.sortOrder === "desc"
              ? "text-stone-700"
              : ""
          }`}
          onClick={() => handleSorting(item.state, "desc")}
        />
      </div>
    );

  const handleChangeMulti = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCheckMulti(!checkMulti);
    const newData = data.map((item) => ({
      ...item,
      CheckMultiple: !checkMulti,
    }));
    setMachineTestAssignmentFinishedGood(newData);
  };

  return (
    <thead>
      <tr>
        {headerRow1.map((item, index) => (
          <th
            key={index}
            rowSpan={item.name === "Machine" ? undefined : 2}
            colSpan={item.name === "Machine" ? 2 : undefined}
            className=" border-blue-gray-100 bg-blue-gray-50/50 py-4"
          >
            <div className="flex justify-center items-center gap-2">
              {item.name}
              {item.state !== "CheckMultiple" && item.name !== "Machine"
                ? renderSortIcon(item)
                : item.name !== "Machine" && (
                    <>
                      <CheckBox
                        name="CheckMultiple"
                        checked={checkMulti}
                        onChange={(e) => handleChangeMulti(e)}
                      />
                    </>
                  )}
            </div>
          </th>
        ))}
      </tr>
      <tr>
        {headerRow2.map((item, index) => (
          <th
            key={index}
            className=" border-blue-gray-100 bg-blue-gray-50/50 py-4"
          >
            <div className="flex justify-center items-center gap-2">
              {item.name}
              {renderSortIcon(item)}
            </div>
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHeader;
