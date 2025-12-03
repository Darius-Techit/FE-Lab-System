import Typography from "../../../common/Typography";
import NoData from "../../../../assets/images/no-data.jpg";
import { RegisterTableBodyProps } from "../../../../utils/props/SampleBorrowing";

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  onActiveRowRight,
  setModal,
}: RegisterTableBodyProps) => {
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
        data.map((item, index) => (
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
              setModal((prev: boolean) => !prev);
              if (onActiveRowRight) onActiveRowRight(index, item);
            }}
          >
            <td className="text-center py-4">{item.Lab_No}</td>
            <td className="text-center py-4">{item.Season}</td>
            <td className="text-center py-4">{item.Stage}</td>
            <td className="text-center py-4">{item.Model_Name}</td>
            <td className="text-center py-4">{item.Article}</td>
            <td className="text-center py-4">{item.Test_Type}</td>
            <td className="text-center py-4">{item.Product_Level}</td>
            <td className="text-center py-4">{item.BR_Date}</td>
            <td className="text-center py-4">{item.Cartoon_No}</td>
            <td className="text-center py-4">{item.Total_Testing_Quantity}</td>
            <td className="text-center py-4">{item.Total_Borrow_Quantity}</td>
            <td className="text-center py-4">{item.Total_Stock_Quantity}</td>
            <td className="text-center py-4">
              <input
                type="checkbox"
                checked={item.Destroy ? true : false}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
              />
            </td>
            <td className="text-center py-4">{item.Estimate_Destroy_Date}</td>
            <td className="text-center py-4">{item.Remark}</td>
          </tr>
        ))
      )}
    </tbody>
  );
};

export default TableBody;
