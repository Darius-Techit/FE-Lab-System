import NoData from "../../../../../../../../../../assets/images/no-data.jpg";
import { MdOutlineCheckBox } from "react-icons/md";
import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import Typography from "../../../../../../../../../../components/common/Typography";
import { TableProps } from "../../../../../../../../../../utils/props/components/Table";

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
                  className={`px-6 py-4 w-[70px] ${
                    item.Status === "Received" ? "bg-[#c5e0b4]" : "bg-[#f8cbad]"
                  }`}
                >
                  {item.Status}
                </td>
                <td className="px-6 py-4 w-[70px]">{item.CR0}</td>
                <td className="px-6 py-4 w-[70px]">{item.CR1}</td>
                <td className="px-6 py-4 w-[70px]">{item.CR2}</td>
                <td className="px-6 py-4 w-[70px]">{item.CS1}</td>
                <td className="px-6 py-4 w-[70px]">{item.CS2}</td>
                <td className="px-6 py-4 w-[70px]">{item.CS3}</td>
                <td className="px-6 py-4 w-[70px]">{item.Trial}</td>
                <td className="px-6 py-4 w-[70px]">{item.ToTal}</td>

                {/* {header?.map((value, indexx) => (
                  <td className="px-6 py-4 w-[80px]" key={indexx}>
                    {typeof item[value.state] === "boolean" ? (
                      item[value.state] ? (
                        <MdOutlineCheckBox size={18} />
                      ) : (
                        <MdOutlineCheckBoxOutlineBlank size={18} />
                      )
                    ) : (
                      item[value.state]
                    )}
                  </td>
                ))} */}
              </tr>
            ))}
          </>
        )}
      </tbody>
    </>
  );
};

export default TableBody;
