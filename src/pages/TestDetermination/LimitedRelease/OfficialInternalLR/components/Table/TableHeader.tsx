import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { TableProps } from "../../../../../../utils/props/components/Table";

type TableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

const TableHeader = ({
  header,
  activeSort,
  handleSorting,
}: TableHeaderProps) => {
  const renderSortIcon = (item: TableProps) =>
    item.state !== "Action" && (
      <div className="flex flex-col ml-1">
        <MdKeyboardArrowUp
          className={`cursor-pointer ${activeSort.sortField === item.state &&
            activeSort.sortOrder === "asc"
            ? "text-stone-700"
            : ""
            }`}
          onClick={() => handleSorting(item.state, "asc")}
        />
        <MdKeyboardArrowDown
          className={`cursor-pointer ${activeSort.sortField === item.state &&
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
        {header.map((item, index) => (
          <th
            key={index}
            className={`${item.width} border-y ${item.state === "Attachment" || item.state === "Reason" || item.state === "Ticket_ID" || item.state === "Comment"
              ? "border-blue-gray-100 bg-[#f9d342] text-[#292826]"
              : item.state === "Document_Check" ||
                item.state === "Release_Reject" ||
                item.state === "Lab_Sup_Confirm"
                ? "border-blue-gray-100 bg-[#18656d]"
                : "border-blue-gray-100 bg-blue-gray-50/50"
              } py-4 px-2`}
          >
            <div className="flex justify-center items-center gap-2">
              {item.name}
              {item.state !== "History" && item.state !== "" && renderSortIcon(item)}
            </div>
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHeader;
