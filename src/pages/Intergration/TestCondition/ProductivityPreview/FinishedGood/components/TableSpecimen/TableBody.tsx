import {
  MdOutlineCheckBox,
  MdOutlineCheckBoxOutlineBlank,
} from "react-icons/md";
import { TableProps } from "../../../../../../../utils/props/components/Table";
import Typography from "../../../../../../../components/common/Typography";
import NoData from "../../../../../../../assets/images/no-data.jpg";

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
            <td className="px-6 py-4">{item.Lab_Receive_Date}</td>
            <td className="px-6 py-4">{item.Finished_Date}</td>
            <td className="px-6 py-4">{item.Machine_Name}</td>
            <td className="px-6 py-4">{item.Machine_No}</td>
            <td className="px-6 py-4">{item.Tester}</td>
            <td className="px-6 py-4">{item.Method_Name}</td>
            <td className="px-6 py-4">{item.Not_Yet_Receive}</td>
            <td className="px-6 py-4">{item.Received}</td>
            <td className="px-6 py-4">{item.Pending}</td>
            <td className="px-6 py-4">{item.Testing}</td>
            <td className="px-6 py-4">{item.Done}</td>
            <td className="px-6 py-4">{item.Target}</td>
            <td
              className={`px-6 py-4 ${
                item.Effeciency < 100 && item.Effeciency !== 0
                  ? "text-red-600"
                  : item.Effeciency === 0
                  ? ""
                  : "text-[#00b050]"
              }`}
            >
              {item.Effeciency === 0 || item.Effeciency === null ? (
                <>{item.Effeciency}</>
              ) : (
                <>{item.Effeciency}%</>
              )}
            </td>
          </tr>
        ))
      )}
    </tbody>
  );
};

export default TableBody;
