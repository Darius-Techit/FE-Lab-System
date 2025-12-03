import Typography from "../../../../../../../../../../../components/common/Typography";
import { TableProps } from "../../../../../../../../../../../utils/props/components/Table";
import NoData from "../../../../../../../../../../../../src/assets/images/no-data.jpg";
import { IRegisterTestArticleList } from "../../../../../../../../../../../interface/RegisterTest";
import { ConvertDate } from "../../../../../../../../../../../utils/helper/convert";

type TableHeaderProps = {
  header: TableProps[];
  data: IRegisterTestArticleList[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight?: (key: number, data: any) => void;
  setOpenModalRow?: (item: boolean) => void;
  setGetNameColumn: (column: string) => void;
};

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  onActiveRowRight,
  setGetNameColumn,
}: TableHeaderProps) => {
  return (
    <>
      <tbody>
        {data?.length === 0 ? (
          <tr>
            <td colSpan={header?.length} className="text-center px-4 py-4">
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
                  if (onActiveRowRight) onActiveRowRight(index, item);
                  setGetNameColumn("Lab_Confirm");
                }}
              >
                <td className="text-center px-4 py-4">
                  {ConvertDate(item.Booking_Date)}
                </td>
                <td className="text-center px-4 py-4">{item.Form_Type}</td>
                <td className="text-center px-4 py-4">{item.Article}</td>
                <td className="text-center px-4 py-4">{item.Season}</td>
                <td className="text-center px-4 py-4">
                  {item.Material_Way_ID}
                </td>
                <td className="text-center px-4 py-4">{item.Size}</td>
                <td className="text-center px-4 py-4">{item.Test_Type}</td>
                <td className="text-left px-4 py-4 w-56 max-w-[22em] break-words whitespace-normal">
                  {item.Comment}
                </td>
              </tr>
            ))}
          </>
        )}
      </tbody>
    </>
  );
};

export default TableBody;
