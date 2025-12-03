import Typography from "../../../../../../../../../../../../../components/common/Typography";
import { IHistoryTestResultCMA } from "../../../../../../../../../../../../../interface/ShowHistoryTestResult";
import { TableProps } from "../../../../../../../../../../../../../utils/props/components/Table";
import NoData from "../../../../../../../../../../../../../../src/assets/images/no-data.jpg";

type TableHeaderProps = {
  header: TableProps[];
  data: IHistoryTestResultCMA[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  setClicked?: any;
  setPoints?: any;
  setName?: any;
};

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  setClicked,
  setPoints,
  setName,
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
                className={`${index % 2 === 0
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
                  setName("Export_Excel_History");
                  setClicked((prevClicked: any) =>
                    index !== activeRow ? true : !prevClicked
                  );
                  setPoints({
                    x: e.pageX,
                    y: e.pageY,
                  });
                }}
              >
                <td className="text-center px-4 py-4">{item.Article}</td>
                <td className="text-center px-4 py-4">{item.Stage}</td>
                <td className="text-center px-4 py-4">
                  {item.Lab_Receive_Date}
                </td>
                <td className="text-left px-4 py-4 w-32 max-w-[16rem] break-words whitespace-normal">
                  {item.Method_Name}
                </td>
                <td className="text-left px-4 py-4 w-28 max-w-[16rem] break-words whitespace-normal">
                  {item.Foot}
                </td>
                <td className="text-center px-4 py-4">{item.Version}</td>
                <td className="text-center px-4 py-4">{item.Result}</td>
                <td className="text-center px-4 py-4 w-32">
                  {item.Standard_Requirement_Result}
                </td>
                <td className="text-center px-4 py-4 w-32">
                  {item.Extra_10_Requirement_Result}
                </td>
                <td className="text-center px-4 py-4 w-32">
                  {item.Extra_20_Requirement_Result}
                </td>
                <td className="text-center px-4 py-4">{item.Evaluation}</td>
                <td className="text-center px-4 py-4">{item.Comment}</td>
                <td className="text-center px-4 py-4">{item.Create_UserID}</td>
                <td className="text-center px-4 py-4">
                  {item.Create_User_Date}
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
