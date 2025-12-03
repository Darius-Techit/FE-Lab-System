import { TableProps } from "../../../../../../utils/props/components/Table";
import Typography from "../../../../../../components/common/Typography";
import NoData from "../../../../../../assets/images/no-data.jpg";
import { ILimitedReleaseFactoryDisclaimer } from "../../../../../../interface/FactoryDisclaimer";
import { FaRegEdit } from "react-icons/fa";
import { FaCalendar } from "react-icons/fa";
import { ConvertDate } from "../../../../../../utils/helper/convert";
import { CgAttachment } from "react-icons/cg";

type TableBodyProps = {
  header: TableProps[];
  data: ILimitedReleaseFactoryDisclaimer[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight: (key: number, data: any) => void;
  setGetNameColumn: (column: string) => void;
  setClicked?: any;
  setPoints?: any;
  setName?: any;
};

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  onActiveRowRight,
  setGetNameColumn
}: TableBodyProps) => {
  return (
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
        data.map((item: ILimitedReleaseFactoryDisclaimer, index: number) => (
          <tr
            key={index}
            className={`${index % 2 === 0
              ? activeRow === index
                ? "bg-[#2159de]/60 text-white"
                : "bg-white dark:bg-[#202940] dark:text-white"
              : activeRow === index
                ? "bg-[#2159de]/60 text-white"
                : "bg-slate-50 dark:bg-[#202940] dark:text-white"
              } transition-all ease-linear duration-100 border-b dark:border-none cursor-pointer`}
            onClick={() => {
              onActiveRow(index, item);
            }}
            onContextMenu={(e: any) => {
              if (onActiveRowRight) onActiveRowRight(index, item);
              e.preventDefault();
            }}
          >
            <td
              className="px-6 py-4 text-center"
            >
              <div
                className={`flex flex-row gap-2 items-center ${item.FD_No ? "justify-between" : "justify-end"
                  } `}
                onClick={(e: any) => {
                  e.preventDefault();
                  setGetNameColumn("FD_No");
                }}
              >
                <div>{item.FD_No}</div>
                <div>
                  <FaRegEdit size={20} />
                </div>
              </div>
            </td>
            <td
              className="px-6 py-4 text-center"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
              }}
            >
              {item.Season}
            </td>
            <td
              className="px-6 py-4 text-center"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
              }}
            >
              {item.Article}
            </td>
            <td
              className="px-6 py-4 text-center"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
              }}
            >
              {item.FD_Name}
            </td>
            <td
              className="px-6 py-4 text-center"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
              }}
            >
              {item.Model_ID}
            </td>
            <td
              className="px-6 py-4 text-center"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
              }}
            >
              {item.Model_Name}
            </td>
            <td
              className="px-6 py-4 text-center"
            >
              <div
                className={`flex flex-row gap-2 items-center ${item.Approved_Date ? "justify-between" : "justify-end"
                  } `}
                onClick={(e: any) => {
                  e.preventDefault();
                  setGetNameColumn("Approved_Date");
                }}
              >
                <div>{ConvertDate(item.Approved_Date)}</div>
                <div>
                  <FaCalendar />
                </div>
              </div>
            </td>
            <td
              className="px-6 py-4 text-center"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
              }}
            >
              {item.Failed_Items}
            </td>
            <td
              className="px-6 py-4 text-center"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
              }}
            >
              {item.Comment}
            </td>
            <td className="px-6 py-4 w-34 max-w-[24rem] break-words whitespace-normal">
              <div
                className={`flex flex-row gap-2 items-center justify-center `}
                onClick={(e: any) => {
                  e.preventDefault();
                  setGetNameColumn("Attachment_Name");
                }}
              >
                <CgAttachment size={18} />
                <div className=" underline">Show Attachment</div>
              </div>
            </td>
            <td
              className="px-6 py-4 text-center"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
              }}
            >
              {item.User_Lab}
            </td>
            <td
              className="px-6 py-4 text-center"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
              }}
            >
              <div>{ConvertDate(item.Modify_Date)}</div>
            </td>
          </tr>
        ))

      )}
    </tbody>
  );
};

export default TableBody;
