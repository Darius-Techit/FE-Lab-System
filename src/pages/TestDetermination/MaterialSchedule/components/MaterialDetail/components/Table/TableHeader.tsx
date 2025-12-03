import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { TableProps } from "../../../../../../../utils/props/components/Table";

type TableHeaderProps = {
  headerRow1: TableProps[];
  headerRow2: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

const TableHeader = ({
  headerRow1,
  headerRow2,
  activeSort,
  handleSorting,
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

  return (
    <thead>
      <tr>
        {headerRow1.map((item, index) => (
          <th
            key={index}
            rowSpan={
              item.name === "LAB" ||
              item.name === "Purchasing" ||
              item.name === "FD"
                ? undefined
                : 2
            }
            colSpan={
              item.name === "LAB" ||
              item.name === "Purchasing" ||
              item.name === "FD"
                ? 3
                : undefined
            }
            className=" bg-blue-gray-50/50 text-white text-[12px] p-2 text-center"
          >
            <div className="flex justify-center items-center gap-2">
              {item.name}
              {item.state && renderSortIcon(item)}
            </div>
          </th>
        ))}
      </tr>
      <tr>
        {headerRow2.map((item, index) => (
          <th
            key={index}
            className=" bg-blue-gray-50/50 text-white text-[12px] p-2 text-center"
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
