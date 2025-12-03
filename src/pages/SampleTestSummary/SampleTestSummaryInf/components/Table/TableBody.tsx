import { HiDotsVertical } from "react-icons/hi";
import NoData from "../../../../../assets/images/no-data.jpg";
import Typography from "../../../../../components/common/Typography";
import { ISampleTestSummary } from "../../../../../interface/SampleTestSummary";
import { TableProps } from "../../../../../utils/props/components/Table";
import { ConvertDate } from "../../../../../utils/helper/convert";

type TableHeaderProps = {
  header1: TableProps[];
  header2: TableProps[];
  header3: TableProps[];
  data: Array<ISampleTestSummary>;
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight?: (key: number, data: any) => void;
  setGetNameColumn: (column: string) => void;
};

const TableBody = ({
  header1,
  header2,
  header3,
  data,
  activeRow,
  onActiveRow,
  setGetNameColumn,
}: TableHeaderProps) => {
  return (
    <tbody>
      {data.length === 0 ? (
        <tr>
          <td
            colSpan={header1.length + header2.length + header3.length - 1}
            className="text-center px-6 py-1"
          >
            <div className="relative my-5">
              <img
                src={NoData}
                alt="No data available"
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
        data.map((item: ISampleTestSummary, index: number) => (
          <tr
            className={`
                      ${
                        activeRow === index
                          ? "bg-[#2159de]/60 text-white"
                          : index % 2 === 0
                          ? "bg-white dark:bg-[#202940] dark:text-white"
                          : "bg-slate-50 dark:bg-[#202940] dark:text-white"
                      }
                      transition-all ease-linear duration-100 
                      border-b dark:border-none cursor-pointer py-5
                    `}
            key={index}
            onClick={() => onActiveRow(index, item)}
          >
            <td className="px-2 py-1 text-center">{item.Model_Name}</td>
            <td className="px-2 py-1 text-center">{item.Article}</td>
            <td className="px-2 py-1 text-center">{item.Model_ID}</td>
            <td className="px-2 py-1 text-center">{item.Main_Sub}</td>
            <td className="px-2 py-1 text-center border-r-2">
              {item.Factory_Disclaimer}
            </td>
            <td
              className="px-2 py-1 text-center underline"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Pending_FGT");
              }}
            >
              {item.Pending_FGT}
            </td>
            <td
              className="px-2 py-1 text-center underline"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Under_Testing_FGT");
              }}
            >
              {item.Under_Testing_FGT}
            </td>
            <td
              className="px-2 py-1 text-center underline border-r-2"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("LR_Fail_FGT");
              }}
            >
              {item.LR_Fail_FGT}
            </td>
            <td
              className="px-2 py-1 text-center underline"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Pending_CMA");
              }}
            >
              {item.Pending_CMA}
            </td>
            <td
              className="px-2 py-1 text-center underline"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Under_Testing_CMA");
              }}
            >
              {item.Under_Testing_CMA}
            </td>
            <td
              className="px-2 py-1 text-center underline border-r-2"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("LR_Fail_CMA");
              }}
            >
              {item.LR_Fail_CMA}
            </td>
            <td
              className="px-2 py-1 text-center underline"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Pending_CT09");
              }}
            >
              {item.Pending_CT09}
            </td>
            <td
              className="px-2 py-1 text-center underline"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Under_Testing_CT09");
              }}
            >
              {item.Under_Testing_CT09}
            </td>
            <td
              className="px-2 py-1 text-center underline border-r-2"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("LR_Fail_CT09");
              }}
            >
              {item.LR_Fail_CT09}
            </td>
            {/* <td className="px-2 py-1 text-center">{ConvertDate(item.ETC)}</td> */}
            {/* <td className="px-2 py-1 text-center">{item.Stage}</td> */}
            <td className="px-2 py-1 text-center">
              {item.Material_Pending_DTR}
            </td>
            <td className="px-2 py-1 text-center">{item.Material_Fail_DTR}</td>
            <td className="px-2 py-1 text-center border-r-2">
              {item.Material_Pass_DTR}
            </td>
            <td className="px-2 py-1 text-center">
              {item.Material_Pending_FTR}
            </td>
            <td className="px-2 py-1 text-center">{item.Material_Fail_FTR}</td>
            <td className="px-2 py-1 text-center">{item.Material_Pass_FTR}</td>
            <td className="px-6 py-1 text-center">
              <button
                onClick={(e: any) => {
                  e.preventDefault();
                }}
                className=" overflow-hidden rounded-full bg-transparent p-2.5 transition-all duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] active:-translate-y-1 active:scale-x-90 active:scale-y-110"
              >
                <HiDotsVertical size={23} />
              </button>
            </td>
          </tr>
        ))
      )}
    </tbody>
  );
};

export default TableBody;
