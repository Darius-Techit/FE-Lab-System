import Typography from "../../../common/Typography";
import { TableProps } from "../../../../utils/props/components/Table";
import { IRegisterBorrowing } from "../../../../utils/interface/SampleBorrowing";
import { ConvertAllDate } from "../../../../utils/helper/convert";
import NoData from "../../../../assets/images/no-data.jpg";

type Props = {
  header: TableProps[];
  data: IRegisterBorrowing[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  setClickColumn: (column: string) => void;
};

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  setClickColumn,
}: Props) => {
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
                className="text-center py-4"
                onClick={() => setClickColumn("Lab_No")}
              >
                {item.Lab_No}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Borrow_Dated")}
              >
                {item.Borrow_Dated}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Return_Dated")}
              >
                {item.Return_Dated}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Date_Gap")}
              >
                {item.Date_Gap}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Total_Testing_Quantity")}
              >
                {item.Total_Testing_Quantity}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Total_Borrow_Quantity")}
              >
                {item.Total_Borrow_Quantity}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Total_Stock_Quantity")}
              >
                {item.Total_Stock_Quantity}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Lab_Status")}
              >
                <div>
                  <div>{item.Lab_Status}</div>
                  <div className="text-[11px]">
                    {ConvertAllDate(item.Lab_Dated)}
                  </div>
                </div>
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Borrow_Status")}
              >
                <input
                  type="checkbox"
                  checked={item.Borrow_Status ? true : false}
                  disabled
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                />
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Return_Status")}
              >
                <input
                  type="checkbox"
                  checked={item.Return_Status ? true : false}
                  disabled
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                />
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Staff_ID")}
              >
                {item.Staff_ID} - {item.Staff_Name}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Department_Name")}
              >
                {item.Department_Name}{" "}
                {![null, "null", ""].includes(item.Category)
                  ? `- ${item.Category}`
                  : ""}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Lab_Name")}
              >
                {item.Lab_User}
              </td>
              <td className="text-center py-4">{item.Lab_Name}</td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Borrow_Test_Method")}
              >
                {item.Borrow_Test_Method}
              </td>
            </tr>
          );
        })
      )}
    </tbody>
  );
};

export default TableBody;
