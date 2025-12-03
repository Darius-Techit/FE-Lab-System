import Typography from "../../../common/Typography";
import NoData from "../../../../assets/images/no-data.jpg";
import { AlignmentWithCustomerTableBodyProps } from "../../../../utils/props/AlignmentWithCustomer";
import { CgAttachment } from "react-icons/cg";
import SEND_MAIL_ICON from "../../../../assets/icons/Send_Mail.png";

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  setClickColumn,
}: AlignmentWithCustomerTableBodyProps) => {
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
                onClick={() => setClickColumn("No")}
              >
                <div className="flex flex-row gap-2 items-center">
                  <CgAttachment size={18} />
                  {item.No}
                </div>
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Classification")}
              >
                {item.Classification}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Document_Content")}
              >
                {item.Document_Content}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Amendment_Content")}
              >
                {item.Amendment_Content}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Product_Name")}
              >
                {item.Product_Name}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Model_ID")}
              >
                {item.Model_ID}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Article")}
              >
                {item.Article}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Status")}
              >
                {item.Status}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("LO_Alignment")}
              >
                {item.LO_Alignment}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Alignment_Date")}
              >
                {item.Alignment_Date}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Type")}
              >
                {item.Type}
              </td>
            </tr>
          );
        })
      )}
    </tbody>
  );
};

export default TableBody;
