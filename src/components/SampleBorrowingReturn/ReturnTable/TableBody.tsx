import Typography from "../../common/Typography";
import NoData from "../../../assets/images/no-data.jpg";
import { FaRegEdit } from "react-icons/fa";
import { ReturnTableBodyProps } from "../../../utils/props/SampleBorrowingReturn";

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  setClickColumn,
}: ReturnTableBodyProps) => {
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
                className="text-center py-4 flex items-center gap-3"
                onClick={() => setClickColumn("Lab_No")}
              >
                {item.Lab_No} <FaRegEdit size={23} />
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Season")}
              >
                {item.Season}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Stage")}
              >
                {item.Stage}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Article")}
              >
                {item.Article}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Category")}
              >
                {item.Category}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Model_Name")}
              >
                {item.Model_Name}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Test_Type")}
              >
                {item.Test_Type}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Product_Level")}
              >
                {item.Product_Level}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("BR_Date")}
              >
                {item.BR_Date}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Booking_Date")}
              >
                {item.Booking_Date}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Lab_Receive_Date")}
              >
                {item.Lab_Receive_Date}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Delivery_Status")}
              >
                {item.Delivery_Status}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Lab_Status")}
              >
                {item.Lab_Status}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Lab_Comment")}
              >
                {item.Lab_Comment}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Return_Status")}
              >
                <input
                  type="checkbox"
                  checked={item.Return_Status ? true : false}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                />
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Return_Dated")}
              >
                {item.Return_Dated}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Lab_Remark")}
              >
                {item.Lab_Remark}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Staff_ID")}
              >
                {item.Staff_ID}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("ID_Number")}
              >
                {item.Staff_Name}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Lab_ID")}
              >
                {item.Lab_ID}
              </td>
              <td
                className="text-center py-4"
                onClick={() => setClickColumn("Lab_Name")}
              >
                {item.Lab_Name}
              </td>
            </tr>
          );
        })
      )}
    </tbody>
  );
};

export default TableBody;
