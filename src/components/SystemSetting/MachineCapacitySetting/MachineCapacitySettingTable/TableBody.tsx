import Typography from "../../../common/Typography";
import NoData from "../../../../assets/images/no-data.jpg";
import { MachineCapacitySettingTableBodyProps } from "../../../../utils/props/MachineCapacitySetting";
import { FiEdit } from "react-icons/fi";

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  setClickColumn,
}: MachineCapacitySettingTableBodyProps) => {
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
                className="text-center p-4 border-b border-x"
                onClick={() => setClickColumn("Machine_Name")}
              >
                {item.Machine_Name}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Machine_No")}
              >
                {item.Machine_No}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Method_Name")}
              >
                {item.Method_Name}
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Machine_Per")}
              >
                <div
                  className={`flex flex-row gap-2 items-center ${
                    item.Machine_Per ? "justify-end" : "justify-between"
                  } `}
                >
                  <div>{item.Machine_Per}</div>
                  <div>
                    <FiEdit size={20} />
                  </div>
                </div>
              </td>
              <td
                className="text-center p-4 border-b border-r"
                onClick={() => setClickColumn("Circle_Time")}
              >
                <div
                  className={`flex flex-row gap-2 items-center ${
                    item.Circle_Time ? "justify-end" : "justify-between"
                  } `}
                >
                  <div>{item.Circle_Time}</div>
                  <div>
                    <FiEdit size={20} />
                  </div>
                </div>
              </td>
            </tr>
          );
        })
      )}
    </tbody>
  );
};

export default TableBody;
