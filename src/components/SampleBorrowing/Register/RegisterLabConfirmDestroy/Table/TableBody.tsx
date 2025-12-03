import Typography from "../../../../common/Typography";
import NoData from "../../../../../assets/images/no-data.jpg";
import { RegisterLabConfirmDestroyTableBodyProps } from "../../../../../utils/props/SampleBorrowing";

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
}: RegisterLabConfirmDestroyTableBodyProps) => {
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
          >
            <td className="text-center py-4">{item.Lab_No}</td>
            <td className="text-center py-4">{item.Form_Type}</td>
            <td className="text-center py-4">{item.Season}</td>
            <td className="text-center py-4">{item.Stage}</td>
            <td className="text-center py-4">{item.Model_Name}</td>
            <td className="text-center py-4">{item.Article}</td>
            <td className="text-center py-4">{item.Size}</td>
            <td className="text-center py-4">{item.Total_Testing_Quantity}</td>
            <td className="text-center py-4">{item.Total_Borrow_Quantity}</td>
            <td className="text-center py-4">{item.Total_Stock_Quantity}</td>
          </tr>
        ))
      )}
    </tbody>
  );
};

export default TableBody;
