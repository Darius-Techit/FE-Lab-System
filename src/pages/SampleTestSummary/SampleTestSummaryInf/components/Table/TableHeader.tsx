import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { TableProps } from "../../../../../utils/props/components/Table";

type TableHeaderProps = {
  header1: TableProps[];
  header2: TableProps[];
  header3: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

const TableHeader = ({
  header1,
  header2,
  header3,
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
    <>
      <thead>
        <tr>
          {header1.map((item, index) => (
            <th
              key={index}
              rowSpan={
                item.name === "Finish Good" || item.name === "Material"
                  ? undefined
                  : 3
              }
              colSpan={
                item.name === "Finish Good"
                  ? 10
                  : item.name === "Material"
                  ? 5
                  : undefined
              }
              className={` w-[${item.width}] border-blue-gray-100 bg-blue-gray-50/50 py-2 px-2`}
            >
              <div className="flex justify-center items-center gap-2">
                {item.name}
                {item.name !== "Finish Good" &&
                  item.name !== "Material" &&
                  renderSortIcon(item)}
              </div>
            </th>
          ))}
        </tr>
        <tr>
          {header2.map((item, index) => (
            <th
              key={index}
              className={` w-[${item.width}] border-blue-gray-100 bg-blue-gray-50/50 py-2 px-2`}
              rowSpan={
                item.name === "ETC" || item.name === "Stage" ? 2 : undefined
              }
              colSpan={
                item.name === "ETC" || item.name === "Stage" ? undefined : 3
              }
            >
              <div className="flex justify-center items-center gap-2">
                {item.name}
                {(item.name == "ETC" || item.name === "Stage") &&
                  renderSortIcon(item)}
              </div>
            </th>
          ))}
        </tr>
        <tr>
          {header3.map((item, index) => (
            <th
              key={index}
              className={` w-[${item.width}] border-blue-gray-100 bg-blue-gray-50/50 py-2 px-2`}
            >
              <div className="flex justify-center items-center gap-2">
                {item.name}
                {renderSortIcon(item)}
              </div>
            </th>
          ))}
        </tr>
      </thead>
    </>
  );
};

export default TableHeader;
