import {
  MdOutlineCheckBox,
  MdOutlineCheckBoxOutlineBlank,
} from "react-icons/md";
import NoData from "../../../../../../../assets/images/no-data.jpg";
import { TableProps } from "../../../../../../../utils/props/components/Table";
import Typography from "../../../../../../../components/common/Typography";

type TableBodyProps = {
  headerRow1: TableProps[];
  headerRow2: TableProps[];
  data: Array<Record<string, any>>;
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight?: (key: number, data: any) => void;
  setOpenModalRow?: (item: boolean) => void;
};

const TableBody = ({
  headerRow1,
  headerRow2,
  data,
  activeRow,
  onActiveRow,
  onActiveRowRight,
  setOpenModalRow,
}: TableBodyProps) => {
  return (
    <tbody>
      {data?.length === 0 ? (
        <tr>
          <td
            colSpan={headerRow1.length + headerRow2.length - 1}
            className="text-center px-6 py-4"
          >
            <div className="relative my-5">
              <img
                src={NoData}
                alt="no_data"
                className="block w-[119px] object-cover m-auto"
              />
              <Typography
                className="text-xl text-slate-600 font-bold"
                name="No data available"
              />
            </div>
          </td>
        </tr>
      ) : (
        data?.map((item, index) => (
          <tr
            key={index}
            className={`${
              index % 2 === 0
                ? activeRow === index
                  ? "bg-[#2159de]/60 text-white"
                  : "bg-white dark:bg-[#202940] dark:text-white"
                : activeRow === index
                ? "bg-[#2159de]/60 text-white"
                : "bg-slate-50 dark:bg-[#202940] dark:text-white"
            } transition-all ease-linear duration-100 border-b dark:border-none cursor-pointer`}
            onClick={() => onActiveRow(index, item)}
            onContextMenu={(e) => {
              e.preventDefault();
              setOpenModalRow?.(true);
              onActiveRowRight?.(index, item);
            }}
          >
            {headerRow1.map((col, i) => {
              if (
                col.name === "LAB" ||
                col.name === "Purchasing" ||
                col.name === "FD"
              )
                return null;
              return (
                <td key={i} className="px-6 py-4 text-center">
                  {typeof item[col.state] === "boolean" ? (
                    item[col.state] ? (
                      <MdOutlineCheckBox size={18} />
                    ) : (
                      <MdOutlineCheckBoxOutlineBlank size={18} />
                    )
                  ) : (
                    item[col.state]
                  )}
                </td>
              );
            })}

            {headerRow2.map((col, i) => (
              <td key={`des-${i}`} className="px-6 py-4 text-center">
                {typeof item[col.state] === "boolean" ? (
                  item[col.state] ? (
                    <MdOutlineCheckBox size={18} />
                  ) : (
                    <MdOutlineCheckBoxOutlineBlank size={18} />
                  )
                ) : (
                  item[col.state]
                )}
              </td>
            ))}
          </tr>
        ))
      )}
    </tbody>
  );
};

export default TableBody;
