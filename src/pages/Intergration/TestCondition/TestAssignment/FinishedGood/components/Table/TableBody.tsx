import { TableProps } from "../../../../../../../utils/props/components/Table";
import Typography from "../../../../../../../components/common/Typography";
import NoData from "../../../../../../../assets/images/no-data.jpg";
import { ITestAssignment } from "../../../../../../../interface/TestAssignment";
import { FaCalendar } from "react-icons/fa";
import Button from "../../../../../../../components/common/Button";
import CheckBox from "../CheckBox";
import { ConvertDate } from "../../../../../../../utils/helper/convert";
import { swalWithBootstrapButtons } from "../../../../../../../utils/helper/Toasts";
import { useAppSelector } from "../../../../../../../hook/useAppSelector";
import { RootState } from "../../../../../../../store";
import React from "react";
import TestAssignmentApi from "../../../../../../../api/TestAssignment/TestAssignment";

type TableBodyProps = {
  headerRow1: TableProps[];
  headerRow2: TableProps[];
  data: ITestAssignment[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  setOpenModalRow?: (item: boolean) => void;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
  setMachineTestAssignmentFinishedGood: (data: Array<any>) => void;
};

const TableBody = ({
  headerRow1,
  headerRow2,
  data,
  activeRow,
  onActiveRow,
  setOpenModalRow,
  setGetNameColumn,
  setRefreshKey,
  setMachineTestAssignmentFinishedGood,
}: TableBodyProps) => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const HandleChangePriority = (item: ITestAssignment) => {
    if (
      (user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
      user.showAll === (import.meta.env.VITE_SHOW_ALL === "true")
    ) {
      if (item.Tester_ID === null) {
        swalWithBootstrapButtons
          .fire({
            title: "Are you sure?",

            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, Checked!",
            cancelButtonText: "No, cancel",
            reverseButtons: true,
          })
          .then(async (result) => {
            if (result.isConfirmed) {
              const response =
                await TestAssignmentApi.addUpdateFinishedGoodPriority({
                  Method_Name: item.Method_Name,
                  Lab_No: item.Lab_No,
                  Article: item.Article,
                  ID_Register_Test: item.ID_Register_Test,
                  Season: item.Season,
                  Priority: !item.Priority,
                });

              if (response.data.status === 200) {
                swalWithBootstrapButtons.fire({
                  title: "Priority",
                  text: response.data.message,
                  icon: "success",
                });
                setRefreshKey((oldKey: any) => oldKey + 1);
              } else {
                swalWithBootstrapButtons.fire({
                  title: "Error",
                  text: response.data.message,
                  icon: "error",
                });
                setRefreshKey((oldKey: any) => oldKey + 1);
              }
            }
          });
      }
    }
  };

  const handleChangeCheckRow = (
    e: React.ChangeEvent<HTMLInputElement>,
    row: ITestAssignment
  ) => {
    const newChecked = e.target.checked;

    const updatedData = data.map((item) =>
      item === row ? { ...item, CheckMultiple: newChecked } : item
    );
    // console.log(updatedData);
    setMachineTestAssignmentFinishedGood(updatedData);
  };

  return (
    <tbody>
      {data?.length === 0 ? (
        <tr>
          <td
            colSpan={headerRow1.length + headerRow2.length - 1}
            className="text-center px-6 py-4"
          >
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
        data?.map((item: ITestAssignment, index: number) => (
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
            onContextMenu={(e) => {
              e.preventDefault();
              setOpenModalRow?.(true);
            }}
          >
            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
            >
              <CheckBox
                name="CheckMultiple"
                checked={!!item.CheckMultiple}
                onChange={(e) => handleChangeCheckRow(e, item)}
              />
            </td>

            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
            >
              {item.Machine_Name}
            </td>
            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
              onClick={(e: any) => {
                if (item.Tester_ID === null) {
                  e.preventDefault();
                  setGetNameColumn("Machine_No");
                }
              }}
            >
              {item.Machine_No}
            </td>
            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
            >
              {item.Method_Name}
            </td>
            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
            >
              {item.Lab_No}
            </td>
            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
            >
              {item.Article}
            </td>
            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
            >
              {item.Stage}
            </td>
            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
            >
              {item.Season}
            </td>
            <td
              className={`px-6 py-4 text-center ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
            >
              {item.Test_Type}
            </td>
            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
            >
              {item.CR2_BR_Deadline}
            </td>
            <td
              className={`px-6 py-4 w-34 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
            >
              {item.Lab_Receive_Date}
            </td>
            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
              onClick={(e: any) => {
                if (item.Test_Date !== null && item.Tester_ID === null) {
                  e.preventDefault();
                  setGetNameColumn("ETC");
                }
              }}
            >
              {item.ETC === null ? (
                <div className="flex flex-row gap-2 items-center justify-end ">
                  <FaCalendar size={14} />
                </div>
              ) : (
                <div className="flex flex-row gap-2 items-center justify-between ">
                  <div>{ConvertDate(item.ETC)}</div>
                  <div>
                    <FaCalendar size={14} />
                  </div>
                </div>
              )}
            </td>
            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
              onClick={(e: any) => {
                if (item.Tester_ID === null) {
                  e.preventDefault();
                  setGetNameColumn("Test_Date");
                }
              }}
            >
              {item.Test_Date === null ? (
                <div className="flex flex-row gap-2 items-center justify-end ">
                  <FaCalendar size={14} />
                </div>
              ) : (
                <div className="flex flex-row gap-2 items-center justify-between ">
                  <div>{ConvertDate(item.Test_Date)}</div>
                  <div>
                    <FaCalendar size={14} />
                  </div>
                </div>
              )}
            </td>
            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
            >
              {ConvertDate(item.Finished_Date)}
            </td>
            <td
              className={`${item.Status === "Done"
                ? "text-[#00b050]"
                : item.Status === "Testing"
                  ? "text-[#0036df]"
                  : ""
                } px-6 py-4 `}
            >
              {item.Status}
            </td>
            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
            >
              <CheckBox
                name="Priority"
                checked={!!item.Priority}
                onChange={() => HandleChangePriority(item)}
              />
            </td>
            <td
              className={`px-6 py-4 ${item.ID_Machine_Status === 3 && item.Status !== "Done"
                ? "text-[#ff2718]"
                : item.ID_Machine_Status === 4 && item.Status !== "Done"
                  ? "text-[#bf9000]"
                  : ""
                }`}
              onClick={(e: any) => {
                if (item.Status === "Testing") {
                  e.preventDefault();
                  setGetNameColumn("Tester_ID");
                }
              }}
            >
              {item.Status === "Testing" && (
                <Button
                  label={"Confirm"}
                  type="button"
                  className="!px-4 !py-1 bg-[#3f83f8] hover:bg-[#3f83f8]/80 focus:ring-[#3f83f8]/60 whitespace-nowrap"
                />
              )}
              {item.Status === "Done" && (
                <div className="text-center">{item.Tester_ID}</div>
              )}
            </td>
          </tr>
        ))
      )}
    </tbody>
  );
};

export default TableBody;
