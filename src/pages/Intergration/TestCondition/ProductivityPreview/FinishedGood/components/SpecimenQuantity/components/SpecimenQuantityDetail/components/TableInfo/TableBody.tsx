import NoData from "../../../../../../../../../../../assets/images/no-data.jpg";
import { MdOutlineCheckBox } from "react-icons/md";
import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import { TableProps } from "../../../../../../../../../../../utils/props/components/Table";
import Typography from "../../../../../../../../../../../components/common/Typography";

type TableHeaderProps = {
  header: TableProps[];
  data: Array<Record<string, any>>;
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight?: (key: number, data: any) => void;
  setOpenModalRow?: (item: boolean) => void;
};

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  onActiveRowRight,
  setOpenModalRow,
}: TableHeaderProps) => {
  return (
    <>
      <tbody>
        {data?.length === 0 ? (
          <tr>
            <td colSpan={header?.length} className="text-center px-6 py-4">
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
          <>
            {data?.map((item, index) => (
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
                onContextMenu={(e: any) => {
                  e.preventDefault();
                  if (setOpenModalRow) {
                    setOpenModalRow(true);
                  }
                  if (onActiveRowRight) onActiveRowRight(index, item);
                }}
              >
                <td
                  className={`${
                    item.Status === "Waiting"
                      ? "bg-[#ffe699]"
                      : item.Status === "Testing"
                      ? "bg-[#b4c7e7]"
                      : "bg-[#c5e0b4]"
                  } px-6 py-4 text-center`}
                >
                  {item.Status}
                </td>
                <td className="px-6 py-4">{item.Lab_No}</td>
                <td className="px-6 py-4">{item.Model_Name}</td>
                <td className="px-6 py-4">{item.Model_ID}</td>
                <td className="px-6 py-4">{item.Article}</td>
                <td className="px-6 py-4">{item.Category}</td>
                <td className="px-6 py-4">{item.Main_Sub}</td>
                <td className="px-6 py-4">{item.BR_CR2_Deadline}</td>
                <td className="px-6 py-4">{item.Stage}</td>
                <td className="px-6 py-4">{item.Lab_Receive_Date}</td>
                <td className="px-6 py-4">{item.Finished_Date}</td>
                <td className="px-6 py-4">{item.Test_Schedule}</td>
              </tr>
            ))}
          </>
        )}
      </tbody>
    </>
  );
};

export default TableBody;
