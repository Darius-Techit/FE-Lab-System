import { TableProps } from "../../../../../../../utils/props/components/Table";

type TableHeaderProps = {
  header: TableProps[];
};

const TableHeader = ({ header }: TableHeaderProps) => {
  return (
    <>
      <thead>
        <tr>
          {header.map((item, key) => (
            <th
              key={key}
              className={` w-[${item.width}] border-y border-blue-gray-100 bg-blue-gray-50/50 py-4 `}
            >
              <div className="flex flex-row justify-center items-center gap-2">
                {item.name}
              </div>
            </th>
          ))}
        </tr>
      </thead>
    </>
  );
};

export default TableHeader;
