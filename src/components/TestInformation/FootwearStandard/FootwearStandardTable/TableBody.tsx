import Typography from "../../../common/Typography";
import NoData from "../../../../assets/images/no-data.jpg";
import { FootwearStandardTableBodyProps } from "../../../../utils/props/FootwearStandard";
import { IoChatboxOutline } from "react-icons/io5";
import { CgAttachment } from "react-icons/cg";
import SEND_MAIL_ICON from "../../../../assets/icons/Send_Mail.png";

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  setClickColumn,
}: FootwearStandardTableBodyProps) => {
  return (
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
        data.map((item, index) => {
          return (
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
            >
              <td
                className="text-center p-4 underline border-b border-x"
                onClick={() => setClickColumn("Mail")}
              >
                <div className="flex flex-row gap-2 items-center justify-center">
                  <img
                    src={SEND_MAIL_ICON}
                    alt="icon"
                    className="w-[30px] object-contain"
                  />
                </div>
              </td>
              <td
                className="text-center p-4 underline border-b border-r"
                onClick={() => setClickColumn("Document_ID")}
              >
                <div className="flex flex-row gap-2 items-center">
                  <CgAttachment size={18} />
                  {item.Document_ID}
                </div>
              </td>
              <td
                className="text-center p-4 whitespace-pre-wrap border-b border-r"
                onClick={() => setClickColumn("CTQ_Classification")}
              >
                {item.CTQ_Classification}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Old_Code")}
              >
                {item.Old_Code}
              </td>
              <td
                className="w-[150px] text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Document_Content")}
              >
                {item.Document_Content}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Version")}
              >
                {item.Version}
              </td>
              <td
                className={`text-center p-4 ${
                  item.Status === "active" ? "bg-[#7ed085]" : "bg-[#bdbdbd]"
                } text-white border-b border-r`}
                onClick={() => setClickColumn("Status")}
              >
                {item.Status}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Latest_Updated_Date")}
              >
                {item.Latest_Updated_Date}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Updated_Contents")}
              >
                <div
                  className={`w-[300px] flex flex-row items-center ${
                    item.Updated_Contents ? "justify-between" : "justify-end"
                  }`}
                >
                  <span className="truncate">{item.Updated_Contents}</span>
                  <IoChatboxOutline size={23} />
                </div>
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Modified_By")}
              >
                {item.Modified_By}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Modified")}
              >
                {item.Modified}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Created_By")}
              >
                {item.Created_By}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Doublicate")}
              >
                {item.Doublicate}
              </td>
            </tr>
          );
        })
      )}
    </tbody>
  );
};

export default TableBody;
