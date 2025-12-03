import { TableProps } from "../../../../../../utils/props/components/Table";
import Typography from "../../../../../../components/common/Typography";
import NoData from "../../../../../../assets/images/no-data.jpg";
import { ILimitedReleaseCMARiskyList } from "../../../../../../interface/CMARiskyList";
import { CgAttachment } from "react-icons/cg";
import { TbMessageQuestion } from "react-icons/tb";
import { MdAttachEmail } from "react-icons/md";
import { FaLink } from "react-icons/fa";

type TableBodyProps = {
  header: TableProps[];
  data: ILimitedReleaseCMARiskyList[];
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
        <>
          {data?.map((item, index) => (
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
                {item.Season}
              </td>
              <td
                className="px-6 py-4 text-center"
              >
                {item.Article}
              </td>
              <td
                className="px-6 py-4 text-center"
              >
                {item.Model_ID}
              </td>
              <td
                className="px-6 py-4 text-center"
              >
                {item.Model_Name}
              </td>
              <td
                className="px-6 py-4 text-center"
              >
                {item.Test_Failure_Item}
              </td>
              <td
                className="px-6 py-4 text-center"
              >
                {item.Comment}
              </td>
              <td
                className="px-6 py-4 text-center"
              >
                <div
                  className={`flex flex-row gap-2 items-center ${item.Detailed_Reason_For_Failure ? "justify-between" : "justify-end"
                    } `}
                  onClick={(e: any) => {
                    e.preventDefault();
                    setGetNameColumn("Reason");
                  }}
                >
                  <div>{item.Detailed_Reason_For_Failure}</div>
                  <div>
                    <TbMessageQuestion size={20} />
                  </div>
                </div>
              </td>
              <td
                className="px-6 py-4 text-center"
              >
                {item.Category}
              </td>
              <td
                className="px-6 py-4 text-center"
              >
                {item.Code}
              </td>
              <td
                className="px-6 py-4 text-center"
              >
                {item.Stage}
              </td>
              <td
                className="px-6 py-4 text-center"
              >
                {item.BR_Date}
              </td>
              <td
                className="px-6 py-4 text-center"
              >
                <div
                  className={`flex flex-row gap-2 items-center ${item.Link_To_Test_Data_In_aTP ? "justify-between" : "justify-end"
                    } `}
                  onClick={(e: any) => {
                    e.preventDefault();
                    setGetNameColumn("Link_aTP");
                  }}
                >
                  <div>{item.Link_To_Test_Data_In_aTP}</div>
                  <div>
                    <FaLink size={16} />
                  </div>
                </div>
              </td>
              <td
                className="px-6 py-4 text-center"
              >
                <div
                  className={`flex flex-row gap-2 items-center ${item.LO_Mail ? "justify-between" : "justify-end"
                    } `}
                  onClick={(e: any) => {
                    e.preventDefault();
                    setGetNameColumn("LO_Mail");
                  }}
                >
                  <div>{item.LO_Mail}</div>
                  <div>
                    <MdAttachEmail size={20} />
                  </div>
                </div>
              </td>
              <td
                className="px-6 py-4 text-center"
              >
                <div
                  className={`flex flex-row gap-2 items-center ${item.FD_Mail ? "justify-between" : "justify-end"
                    } `}
                  onClick={(e: any) => {
                    e.preventDefault();
                    setGetNameColumn("FD_Mail");
                  }}
                >
                  <div>{item.FD_Mail}</div>
                  <div>
                    <MdAttachEmail size={20} />
                  </div>
                </div>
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
            </tr>
          ))}
        </>
      )}
    </tbody>
  );
};

export default TableBody;
