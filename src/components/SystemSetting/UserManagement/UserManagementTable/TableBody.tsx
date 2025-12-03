import React from "react";
import { UserManagementTableBodyProps } from "../../../../utils/props/UserManagement";
import NoData from "../../../../assets/images/no-data.jpg";
import Typography from "../../../common/Typography";
import {
  MdOutlineCheckBox,
  MdOutlineCheckBoxOutlineBlank,
} from "react-icons/md";

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  onActiveRowRight,
  setOpenModalRow,
}: UserManagementTableBodyProps) => {
  return (
    <React.Fragment>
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
                  if (setOpenModalRow) {
                    setOpenModalRow(true);
                  }
                  if (onActiveRowRight) onActiveRowRight(index, item);
                }}
              >
                <td className="text-center py-4 border-b border-x">
                  {item.UserID}
                </td>
                <td className="text-center py-4 border-b border-r">
                  {item.Name}
                </td>
                <td className="text-center py-4 border-b border-r">
                  {item.Department_Name}
                </td>
                <td className="text-center py-4 border-b border-r">
                  {[null, "null", ""].includes(item.Category)
                    ? ""
                    : item.Category}
                </td>
                <td className="text-center py-4 border-b border-r">
                  {item.Permission_Name}
                </td>
                <td className="text-center p-4 border-b border-r">
                  <div className="w-[150px] truncate">
                    {item.Leader && item.Leader.split(", ").join("\n")}
                  </div>
                </td>
                <td className="text-center p-4 whitespace-pre-wrap border-b border-r break-words">
                  <div className="w-[150px] truncate">
                    {item.Manager && item.Manager.split(", ").join("\n")}
                  </div>
                </td>
                <td className="text-center py-4 border-b border-r">
                  <div className="flex justify-center">
                    {item.IsAction ? (
                      <MdOutlineCheckBox size={18} />
                    ) : (
                      <MdOutlineCheckBoxOutlineBlank size={18} />
                    )}
                  </div>
                </td>
                <td className="text-center py-4 border-b border-r">
                  {item.Created_User}
                </td>
                <td className="text-center py-4 border-b border-r">
                  {item.Dated_User}
                </td>
              </tr>
            ))}
          </>
        )}
      </tbody>
    </React.Fragment>
  );
};

export default TableBody;
