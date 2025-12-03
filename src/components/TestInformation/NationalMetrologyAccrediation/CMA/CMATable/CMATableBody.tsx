import Typography from "../../../../common/Typography";
import NoData from "../../../../../assets/images/no-data.jpg";

import { CgAttachment } from "react-icons/cg";
import { CMATableBodyProps } from "../../../../../utils/props/NationalMetrologyAccrediationCMA";

import SEND_MAIL_ICON from "../../../../../assets/icons/Send_Mail.png";

const CMATableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  setClickColumn,
}: CMATableBodyProps) => {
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
                onClick={() => setClickColumn("CMA_Code")}
              >
                <div className="flex flex-row gap-2 items-center">
                  <CgAttachment size={18} />
                  {item.CMA_Code}
                </div>
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("CMA_Categories")}
              >
                {item.CMA_Categories}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Sport_Category")}
              >
                {item.Sport_Category}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Intended_Use")}
              >
                {item.Intended_Use}
              </td>
            </tr>
          );
        })
      )}
    </tbody>
  );
};

export default CMATableBody;
