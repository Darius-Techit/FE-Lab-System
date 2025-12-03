import { TableProps } from "../../../../utils/props/components/Table";

import { MdKeyboardArrowUp, MdKeyboardArrowDown } from "react-icons/md";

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
  return (
    <>
      <thead>
        <tr>
          {header.map((item, key) => (
            <th
              key={key}
              className={` w-[${item.width}] border-y border-blue-gray-100 bg-blue-gray-50/50 py-4 px-2`}
            >
              <div className="flex flex-row justify-center items-center gap-2">
                <div className="whitespace-pre-line text-center">
                  {item.name}
                </div>

                {item.name !== "" && (
                  <div className="cursor-pointer">
                    <div
                      className={`cursor-pointer ${
                        activeSort.sortField === item.state &&
                        activeSort.sortOrder === "asc"
                          ? "text-stone-700"
                          : ""
                      } `}
                      onClick={() => handleSorting(item.state, "asc")}
                    >
                      {item.state !== "Action" ? (
                        <MdKeyboardArrowUp size={16} />
                      ) : (
                        ""
                      )}
                    </div>
                    <div
                      className={`cursor-pointer ${
                        activeSort.sortField === item.state &&
                        activeSort.sortOrder === "desc"
                          ? "text-stone-700"
                          : ""
                      } `}
                      onClick={() => handleSorting(item.state, "desc")}
                    >
                      {item.state !== "Action" ? (
                        <MdKeyboardArrowDown size={16} />
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                )}
              </div>
            </th>
          ))}
        </tr>
      </thead>
    </>
  );
};

export default TableHeader;
