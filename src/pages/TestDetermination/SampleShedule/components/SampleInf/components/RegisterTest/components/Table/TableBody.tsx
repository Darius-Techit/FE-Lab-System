import { FaEye } from "react-icons/fa";
import { FaCalendar } from "react-icons/fa";
import { TableProps } from "../../../../../../../../../utils/props/components/Table";
import {
  CaseStatus,
  IRegisterTest,
} from "../../../../../../../../../interface/RegisterTest";
import { ConvertDate } from "../../../../../../../../../utils/helper/convert";
import Typography from "../../../../../../../../../components/common/Typography";
import NoData from "../../../../../../../../../assets/images/no-data.jpg";
import { DeliveryStatusColor } from "../../../../../../../../../interface/SampleShedule";
import { MdOutlinePublishedWithChanges } from "react-icons/md";
import { GoCommentDiscussion } from "react-icons/go";
import { FaFileDownload } from "react-icons/fa";
import { PiNotePencil } from "react-icons/pi";
import { useAppSelector } from "../../../../../../../../../hook/useAppSelector";
import { RootState } from "../../../../../../../../../store";
import { swalWithBootstrapButtons } from "../../../../../../../../../utils/helper/Toasts";
import CheckBox from "../../../../../../../../Intergration/TestCondition/TestAssignment/FinishedGood/components/CheckBox";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";

type TableHeaderProps = {
  header: TableProps[];
  data: Array<IRegisterTest>;
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight?: (key: number, data: any) => void;
  setClicked?: any;
  setPoints?: any;
  setName?: any;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  onActiveRowRight,
  setClicked,
  setPoints,
  setName,
  setGetNameColumn,
  setRefreshKey,
}: TableHeaderProps) => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const HandleChangeFastTrack = (item: IRegisterTest) => {
    if (
      (["34413", "34292", "34760"].includes(user.userid) ||
        user.department === import.meta.env.VITE_IT) &&
      user.showAll === (import.meta.env.VITE_SHOW_ALL === "true")
    ) {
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
            const response = await RegisterTestApi.updateFastTrackRegisterTest({
              ...data,
              ID_Register_Test: item.ID_Register_Test,
              Season: item.Season,
              Article: item.Article,
              Lab_No: item.Lab_No,
              Fast_Track: !item.Fast_Track,
            });

            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Fast Track",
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
  };

  return (
    <tbody>
      {data.length === 0 ? (
        <tr>
          <td colSpan={header.length} className="text-center px-6 py-4">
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
        data.map((item: IRegisterTest, index: number) => (
          <tr
            className={`
                      ${activeRow === index
                ? "bg-[#2159de]/60 text-white"
                : item.Delivery_Status === "Cancelled"
                  ? "bg-[#d9d9d9] text-[#a5a5a5]"
                  : item.Dropped !== false
                    ? "text-red-500 "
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
            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Lab_No}
            </td>
            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Article}
            </td>
            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Stage}
            </td>
            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Size}
            </td>
            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Main_Sub}
            </td>
            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Dev_Type}
            </td>
            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Product_Level}
            </td>
            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Form_Type}
            </td>
            <td
              className="px-6 py-4 w-28 max-w-[16rem] break-words whitespace-normal"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Test_Type}
            </td>
            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setGetNameColumn("Booking_Date");
                // setClicked((prevClicked: any) =>
                //   index !== activeRow ? true : !prevClicked
                // );
                // setPoints({
                //   x: e.pageX,
                //   y: e.pageY,
                // });
              }}
            >
              {ConvertDate(item.Booking_Date)}
            </td>
            <td
              className="px-6 py-4"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Lab_Receive_Date");
              }}
            >
              <div
                className={`flex flex-row gap-2 items-center ${item.Lab_Receive_Date ? "justify-between" : "justify-end"
                  } `}
              >
                <div>{ConvertDate(item.Lab_Receive_Date)} </div>
                <div>
                  <FaCalendar size={13} />
                </div>
              </div>
            </td>
            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Date_Gap}
            </td>
            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.ETA}
            </td>
            <td
              className="px-6 py-4"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Test_Result");
              }}
            >
              <div
                className={`flex flex-row gap-2 items-center ${item.Test_Result ? "justify-between" : "justify-end"
                  } `}
              >
                <div>{item.Test_Result} </div>
                <div>
                  <FaEye size={13} />
                </div>
              </div>
            </td>
            <td
              className={`px-6 py-4 w-44 max-w-[16rem] break-words whitespace-normal ${DeliveryStatusColor(
                item.Delivery_Status
              )}`}
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Delivery_Status &&
                item.Delivery_Status.split("*").map((item, index) => (
                  <div key={index}>{item}</div>
                ))}
            </td>
            <td
              className="px-6 py-4"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("ATP_Date");
              }}
            >
              {item.ATP_Date === null ? (
                <div className="flex flex-row gap-2 items-center justify-end ">
                  <FaCalendar size={14} />
                </div>
              ) : (
                <div className="flex flex-row gap-2 items-center justify-between ">
                  <div>{ConvertDate(item.ATP_Date)}</div>
                  <div>
                    <FaCalendar size={14} />
                  </div>
                </div>
              )}
            </td>
            <td
              className="px-6 py-4 w-48 max-w-[16rem] break-words whitespace-normal"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Failed_Item");
              }}
            >
              {["Testing", "Completed"].includes(
                item.Delivery_Status.split("*")[0]
              ) && (
                  <div
                    className={`flex flex-row gap-2 items-center ${item.Failed_Item ? "justify-between" : "justify-end"
                      } `}
                  >
                    <div>
                      {item.Failed_Item &&
                        item.Failed_Item.split(",").map((error, index) => (
                          <div key={index}>{error}</div>
                        ))}
                    </div>
                    <div>
                      <FaEye size={13} />
                    </div>
                  </div>
                )}
            </td>

            <td
              className="px-6 py-4 w-48 max-w-[16rem] break-words whitespace-normal"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("FD_Decision");
              }}
            >
              <div
                className={`flex flex-row gap-2 items-center w-66 max-w-[16rem] break-words whitespace-normal ${item.FD_Decision_Retest ||
                  item.FD_Decision_Internal_LR ||
                  item.FD_Decision_Official_LR ||
                  item.FD_Decision_Retest_Next_Stage ||
                  item.FD_Decision_CMA_Risky_List ||
                  item.FD_Decision_Factory_Disclaimer ||
                  item.FD_Decision_Pass_First
                  ? "justify-between"
                  : "justify-end"
                  } `}
              >
                <div>
                  {item.FD_Decision_Retest && (
                    <div>{item.FD_Decision_Retest}</div>
                  )}
                  {item.FD_Decision_Internal_LR && (
                    <div>{item.FD_Decision_Internal_LR}</div>
                  )}
                  {item.FD_Decision_Official_LR && (
                    <div>{item.FD_Decision_Official_LR}</div>
                  )}
                  {item.FD_Decision_Retest_Next_Stage && (
                    <div>{item.FD_Decision_Retest_Next_Stage}</div>
                  )}
                  {item.FD_Decision_Pass_First && (
                    <div>{item.FD_Decision_Pass_First}</div>
                  )}
                  {item.FD_Decision_CMA_Risky_List && (
                    <div>{item.FD_Decision_CMA_Risky_List}</div>
                  )}
                  {item.FD_Decision_Factory_Disclaimer && (
                    <div>{item.FD_Decision_Factory_Disclaimer}</div>
                  )}
                </div>
                <div>
                  <MdOutlinePublishedWithChanges size={20} />
                </div>
              </div>
            </td>
            <td className={`px-6 py-4`}>
              <div>{item.Lab_Decision}</div>
            </td>
            <td className={`px-6 py-4 `}>
              <CheckBox
                name="Fast Track"
                checked={!!item.Fast_Track}
                onChange={() => HandleChangeFastTrack(item)}
              />
            </td>
            <td
              className={`px-6 py-4 ${CaseStatus(item.Case_Status)}`}
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Case_Status");
              }}
            >
              <div>{item.Case_Status}</div>
            </td>
            {/* <td
              className="px-6 py-4 w-48 max-w-[16rem] break-words whitespace-normal"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Attachment_Name");
              }}
            >
              {item.Attachment_Name !== null && (
                <div className="flex flex-row items-center gap-2">
                  <div> {item.Attachment_Name}</div>
                  <FaFileDownload size={23} />
                </div>
              )}
            </td> */}
            <td
              className="px-6 py-4 w-66 max-w-[16rem] break-words whitespace-normal"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Staff_Comment");
              }}
            >
              <div
                className={`flex flex-row gap-2 items-center ${item.Lab_Comment ? "justify-end" : "justify-between"
                  } `}
              >
                <div>
                  {item.Staff_Comment && item.Staff_Comment !== "null"
                    ? item.Staff_Comment.split(/\r?\n/g).map((item, index) => (
                      <div key={index}>{item}</div>
                    ))
                    : ""}
                </div>
                <div>
                  <GoCommentDiscussion size={20} />
                </div>
              </div>
            </td>
            <td
              className="px-6 py-4 w-66 max-w-[16rem] break-words whitespace-normal"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Lab_Comment");
              }}
            >
              <div
                className={`flex flex-row gap-2 items-center ${item.Lab_Comment ? "justify-between" : "justify-end"
                  } `}
              >
                <div>
                  {item.Lab_Comment && item.Lab_Comment !== "null"
                    ? item.Lab_Comment.split(/\r?\n/g).map((item, index) => (
                      <div key={index}>{item}</div>
                    ))
                    : ""}
                </div>
                <div>
                  <GoCommentDiscussion size={20} />
                </div>
              </div>
            </td>

            <td
              className="px-6 py-4"
              onClick={(e: any) => {
                e.preventDefault();
                setGetNameColumn("Lab_Remark");
              }}
            >
              <div
                className={`flex flex-row gap-2 items-center ${item.Lab_Remark ? "justify-between" : "justify-end"
                  } `}
              >
                <div>
                  {item.Lab_Remark && item.Lab_Remark !== "null"
                    ? item.Lab_Remark.split(/\r?\n/g).map((item, index) => (
                      <div className="w-66 max-w-[16rem] break-words whitespace-normal" key={index}>{item}</div>
                    ))
                    : ""}
                </div>
                <div>
                  <PiNotePencil size={20} />
                </div>
              </div>
            </td>

            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Staff_ID}
            </td>
            <td
              className="px-6 py-4 text-center"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Staff}
            </td>
            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Lab_Receive_ID}
            </td>
            <td
              className="px-6 py-4"
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
                setName("Lab_Confirm");
                setClicked((prevClicked: any) =>
                  index !== activeRow ? true : !prevClicked
                );
                setPoints({
                  x: e.pageX,
                  y: e.pageY,
                });
              }}
            >
              {item.Lab_Name}
            </td>
          </tr>
        ))
      )}
    </tbody>
  );
};

export default TableBody;
