import { TableProps } from "../../../../../../utils/props/components/Table";
import Typography from "../../../../../../components/common/Typography";
import NoData from "../../../../../../assets/images/no-data.jpg";
import { TbMessageQuestion } from "react-icons/tb";
import SEND_MAIL_ICON from "../../../../../../assets/icons/Send_Mail.png";
import { ILimitedReleaseOfficialLR } from "../../../../../../interface/OfficialLR";
import { FaRegEdit } from "react-icons/fa";
import Button from "../../../../../../components/common/Button";
import { HiDotsVertical } from "react-icons/hi";
import { GiConfirmed } from "react-icons/gi";
import { FaCircle } from "react-icons/fa";
import { GoCommentDiscussion } from "react-icons/go";
import { CgAttachment } from "react-icons/cg";
// import { swalWithBootstrapButtons } from "../../../../../../utils/helper/Toasts";

type TableBodyProps = {
  header: TableProps[];
  data: ILimitedReleaseOfficialLR[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight: (key: number, data: any) => void;
  setGetNameColumn: (column: string) => void;
  setClicked?: any;
  setPoints?: any;
  setName?: any;
};

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRow,
  onActiveRowRight,
  setGetNameColumn,
  setClicked,
  setPoints,
  setName,
}: TableBodyProps) => {
  // const onWarning = () => {
  //   swalWithBootstrapButtons.fire({
  //     html: "<div>FD need to have communicate and contact to LAB</div>",
  //     color: "#e23131",
  //     showClass: {
  //       popup: `
  //         animate__animated
  //         animate__fadeInUp
  //         animate__faster
  //       `,
  //     },
  //     hideClass: {
  //       popup: `
  //         animate__animated
  //         animate__fadeOutDown
  //         animate__faster
  //       `,
  //     },
  //   });
  // };

  return (
    <tbody>
      {data?.length === 0 ? (
        <tr>
          <td colSpan={header?.length} className="text-center px-6 py-4">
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
              onClick={() => {
                onActiveRow(index, item);
              }}
              onContextMenu={(e: any) => {
                if (onActiveRowRight) onActiveRowRight(index, item);
                e.preventDefault();
              }}
            >
              <td
                className="px-6 py-4 text-center"
                onClick={() => setGetNameColumn("Send_Mail")}
              >
                <div className="flex flex-row gap-2 items-center justify-center">
                  <img
                    src={SEND_MAIL_ICON}
                    alt="icon"
                    className="w-[30px] object-contain"
                  />
                </div>
              </td>
              <td className="px-6 py-4 text-center">
                {item.Ticket_ID === null ? (
                  <div className="flex flex-row gap-2 items-center justify-between ">
                    {/* <div onClick={onWarning}>
                      <IoIosWarning className="text-[#df6f23]" size={28} />
                    </div> */}
                    <FaRegEdit
                      size={20}
                      onClick={(e: any) => {
                        if (
                          (item.Lab_Sup_Confirm === null &&
                            item.Document_Check !== "Release") ||
                          (item.Lab_Sup_Confirm === null &&
                            item.Release_Reject === "To be aligned with LO")
                        ) {
                          e.preventDefault();
                          setGetNameColumn("Ticket_ID");
                        }
                      }}
                    />
                  </div>
                ) : (
                  <div className="flex flex-row gap-5 items-center">
                    {/* <div onClick={onWarning}>
                      <IoIosWarning className="text-[#df6f23]" size={28} />
                    </div> */}
                    <div
                      className="flex flex-row gap-2 items-center justify-between"
                      onClick={(e: any) => {
                        if (
                          (item.Lab_Sup_Confirm === null &&
                            item.Document_Check !== "Release") ||
                          (item.Lab_Sup_Confirm === null &&
                            item.Release_Reject === "To be aligned with LO")
                        ) {
                          e.preventDefault();
                          setGetNameColumn("Ticket_ID");
                        }
                      }}
                    >
                      <div>{item.Ticket_ID}</div>
                      <div>
                        <FaRegEdit size={20} />
                      </div>
                    </div>
                  </div>
                )}
              </td>
              <td className="px-6 py-4 w-34 max-w-[24rem] break-words whitespace-normal">
                <div
                  className={`flex flex-row gap-2 items-center justify-center `}
                  onClick={(e: any) => {
                    e.preventDefault();
                    setGetNameColumn("Show_Attachment");
                  }}
                >
                  <CgAttachment size={18} />
                  <div className=" underline">Show Attachment</div>
                </div>
              </td>
              {/* <td className="px-6 py-4 w-34 max-w-[24rem] break-words whitespace-normal">
                {item.Attachment_Name === null ? (
                  <div
                    className="flex flex-row gap-2 items-center justify-end "
                    onClick={(e: any) => {
                      if (
                        (item.Lab_Sup_Confirm === null &&
                          item.Document_Check !== "Release") ||
                        (item.Lab_Sup_Confirm === null &&
                          item.Release_Reject === "To be aligned with LO")
                      ) {
                        e.preventDefault();
                        setGetNameColumn("Attachment_Name");
                        // setGetNameColumn("Show_Attachment");
                      }
                    }}
                  >
                    <FaFileUpload size={20} />
                  </div>
                ) : (
                  <div className="flex flex-row gap-2 items-center justify-between">
                    <div className="flex flex-col gap-2 items-start">
                      {item.Attachment_Name_DTR && (
                        <div>
                          <a
                            href={`${import.meta.env.VITE_URLS
                              }file-url/get-limited-release-attachment?Attachment=${item.Attachment_DTR
                              }`}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                          >
                            <div>
                              {" "}
                              {item.Attachment_Name_DTR ? "DTR : " : ""}
                              {item.Attachment_Name_DTR}
                            </div>
                          </a>
                        </div>
                      )}

                      {item.Attachment_Name_FTR && (
                        <div>
                          <a
                            href={`${import.meta.env.VITE_URLS
                              }file-url/get-limited-release-attachment?Attachment=${item.Attachment_FTR
                              }`}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                          >
                            <div>
                              {" "}
                              {item.Attachment_Name_FTR ? "FTR : " : ""}
                              {item.Attachment_Name_FTR}
                            </div>
                          </a>
                        </div>
                      )}

                      {item.Attachment_Name_FGT && (
                        <div>
                          <a
                            href={`${import.meta.env.VITE_URLS
                              }file-url/get-limited-release-attachment?Attachment=${item.Attachment_FGT
                              }`}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                          >
                            <div>
                              {item.Attachment_Name_FGT ? "FGT : " : ""}
                              {item.Attachment_Name_FGT}
                            </div>
                          </a>
                        </div>
                      )}

                      {item.Attachment_Name_FIT_Test_Report && (
                        <div>
                          <a
                            href={`${import.meta.env.VITE_URLS
                              }file-url/get-limited-release-attachment?Attachment=${item.Attachment_FIT_Test_Report
                              }`}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                          >
                            <div>
                              {item.Attachment_Name_FIT_Test_Report
                                ? "FIT Test Report : "
                                : ""}
                              {item.Attachment_Name_FIT_Test_Report}
                            </div>
                          </a>
                        </div>
                      )}

                      {item.Attachment_Name_Wear_Test_Report && (
                        <div>
                          <a
                            href={`${import.meta.env.VITE_URLS
                              }file-url/get-limited-release-attachment?Attachment=${item.Attachment_Wear_Test_Report
                              }`}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                          >
                            <div>
                              {item.Attachment_Name_Wear_Test_Report
                                ? "Wear Test Report : "
                                : ""}
                              {item.Attachment_Name_Wear_Test_Report}
                            </div>
                          </a>
                        </div>
                      )}

                      {item.Attachment_Name_Email_LO && (
                        <div>
                          <a
                            href={`${import.meta.env.VITE_URLS
                              }file-url/get-limited-release-attachment?Attachment=${item.Attachment_Email_LO
                              }`}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                          >
                            <div>
                              {item.Attachment_Name_Email_LO
                                ? "The alignment E-mail with LO : "
                                : ""}
                              {item.Attachment_Name_Email_LO}
                            </div>
                          </a>
                        </div>
                      )}
                      {item.Attachment_Name_Email_T2 && (
                        <div>
                          <a
                            href={`${import.meta.env.VITE_URLS
                              }file-url/get-limited-release-attachment?Attachment=${item.Attachment_Email_T2
                              }`}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                          >
                            <div>
                              {item.Attachment_Name_Email_T2
                                ? "The commitment E-mail from T2 : "
                                : ""}

                              {item.Attachment_Name_Email_T2}
                            </div>
                          </a>
                        </div>
                      )}
                    </div>
                    <div>
                      <div>
                        <FaFileUpload
                          size={20}
                          onClick={(e: any) => {
                            if (
                              (item.Lab_Sup_Confirm === null &&
                                item.Document_Check !== "Release") ||
                              (item.Lab_Sup_Confirm === null &&
                                item.Release_Reject === "To be aligned with LO")
                            ) {
                              e.preventDefault();
                              setGetNameColumn("Attachment_Name");
                              // setGetNameColumn("Show_Attachment");

                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </td> */}
              <td className="px-6 py-4 text-center">{item.Release_Type}</td>
              <td className="px-6 py-4 text-center">
                {item.Rejected_Test_Type &&
                  item.Rejected_Test_Type.split("@").map((error, index) => (
                    <div key={index}>{error}</div>
                  ))}{" "}
              </td>
              <td className="px-6 py-4 text-center">{item.Lab_No}</td>
              <td className="px-6 py-4 text-center">{item.Model_ID}</td>
              <td className="px-6 py-4 text-center">{item.Model_Name}</td>
              <td className="px-6 py-4 text-center">{item.Article}</td>
              <td className="px-6 py-4 text-center">{item.Intended_Use}</td>
              <td className="px-6 py-4 text-center">{item.BOM_BR_Date}</td>
              <td className="px-6 py-4 text-center">
                {item.Supplier_Material_ID}
              </td>
              <td className="px-6 py-4 text-center">{item.Part_Group}</td>
              <td className="px-6 py-4 text-left w-[500px]">
                {item.Rejected_Test &&
                  item.Rejected_Test.split("@").map((rejectTestItem, index) => (
                    <div key={index} className="flex flex-row gap-2">
                      {item.Rejected_Test.split("@").length > 1 && (
                        <span className="mt-1.5">
                          <FaCircle size={7} />
                        </span>
                      )}
                      {rejectTestItem}
                    </div>
                  ))}
              </td>
              <td
                className="px-6 py-4 text-center"
                onClick={(e: any) => {
                  if (
                    (item.Lab_Sup_Confirm === null &&
                      item.Document_Check !== "Release") ||
                    (item.Lab_Sup_Confirm === null &&
                      item.Release_Reject === "To be aligned with LO")
                  ) {
                    e.preventDefault();
                    setGetNameColumn("Comment");
                  }
                }}
              >
                <div
                  className={`flex flex-row gap-2 items-center ${item.Comment ? "justify-between" : "justify-end"
                    } `}
                >
                  <div>
                    {item.Comment && item.Comment !== "null"
                      ? item.Comment.split(/\r?\n/g).map((item, index) => (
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
                className="px-6 py-4 text-left w-[500px]"
                onClick={(e: any) => {
                  if (
                    (item.Lab_Sup_Confirm === null &&
                      item.Document_Check !== "Release") ||
                    (item.Lab_Sup_Confirm === null &&
                      item.Release_Reject === "To be aligned with LO")
                  ) {
                    e.preventDefault();
                    setGetNameColumn("Reason");
                  }
                }}
              >
                {item.Reason === null ? (
                  <div className="flex flex-row gap-2 items-center justify-end ">
                    <TbMessageQuestion size={20} />
                  </div>
                ) : (
                  <div className="flex flex-row gap-2 items-center justify-between ">
                    <div>
                      {item.Reason.split("@").map((reasonItem, index) => (
                        <div key={index} className="flex flex-row gap-2">
                          {item.Rejected_Test.split("@").length > 1 && (
                            <span className="mt-1.5">
                              <FaCircle size={7} />
                            </span>
                          )}
                          {reasonItem}
                        </div>
                      ))}
                    </div>
                    <div>
                      <TbMessageQuestion size={20} />
                    </div>
                  </div>
                )}
              </td>
              <td
                className={`px-6 py-4 text-center text-[14px] ${item.Status === "Waiting for FD uploading" ||
                  item.Status === "Waiting for FD revise information" ||
                  item.Status === "Waiting for LO alignment"
                  ? "text-[#df6f23]"
                  : item.Status === "Waiting for Document Check" ||
                    item.Status === "Waiting for Lab sup. Validation" ||
                    item.Status === "Waiting for Lab manager confirm"
                    ? "text-[#1d49af]"
                    : item.Status === "Approved"
                      ? "text-[#1ea55b]"
                      : "text-[#c61e1e]"
                  }`}
              >
                {item.Status}
              </td>
              <td className="px-6 py-4 text-center">{item.Date_Requested}</td>
              <td
                className="px-6 py-4 text-center"
                onClick={(e: any) => {
                  if (
                    item.Document_Check === null &&
                    item.Lab_Sup_Confirm === null
                  ) {
                    e.preventDefault();
                    setGetNameColumn("Document_Check");
                  }
                }}
              >
                {item.Document_Check === null ? (
                  <div className="flex flex-row gap-2 items-center justify-end ">
                    <GiConfirmed size={20} />
                  </div>
                ) : (
                  <div className="flex flex-row gap-2 items-center justify-between ">
                    <div>{item.Document_Check}</div>
                    <div>
                      <GiConfirmed size={20} />
                    </div>
                  </div>
                )}
              </td>
              <td
                className="px-6 py-4 text-center"
                onClick={(e: any) => {
                  if (
                    item.Document_Check &&
                    item.Document_Check !== "Reject" &&
                    item.Lab_Sup_Confirm === null
                  ) {
                    e.preventDefault();
                    setGetNameColumn("Release_Reject");
                  }
                }}
              >
                {item.Release_Reject === null ? (
                  <div className="flex flex-row gap-2 items-center justify-end ">
                    <GiConfirmed size={20} />
                  </div>
                ) : (
                  <>
                    {item.Release_Reject === "Return to FD" ? (
                      <div className="flex flex-row gap-2 items-center justify-between ">
                        <div className="flex flex-col items-start">
                          <div>{item.Release_Reject} :</div>
                          <div>{item.Document_Check_Remark}</div>
                        </div>
                        <div>
                          <GiConfirmed size={20} />
                        </div>
                      </div>
                    ) : item.Release_Reject === "Reject" ? (
                      <div className="flex flex-row gap-2 items-center justify-between ">
                        <div className="flex flex-col items-start">
                          <div>{item.Release_Reject} :</div>
                          <div>{item.Release_Reject_Remark}</div>
                        </div>
                        <div>
                          <GiConfirmed size={20} />
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-row gap-2 items-center justify-between ">
                        <div>{item.Release_Reject}</div>
                        <div>
                          <GiConfirmed size={20} />
                        </div>
                      </div>
                    )}
                  </>
                )}
              </td>
              <td className="px-6 py-4 text-center">
                {item.Lab_Sup_Confirm === null ? (
                  <div
                    onClick={(e: any) => {
                      if (item.Release_Reject !== null) {
                        e.preventDefault();
                        setGetNameColumn("Lab_Sup_Confirm");
                      }
                    }}
                  >
                    <Button
                      label={"Confirm"}
                      type="button"
                      className="!px-4 !py-1 bg-[#046804] hover:bg-[#046804]/80 focus:ring-[#046804]/60 whitespace-nowrap"
                    />
                  </div>
                ) : (
                  <div>{item.Lab_Sup_Confirm}</div>
                )}
              </td>
              <td className="px-6 py-4 text-center">
                {item.Responsible_For_Releasing}
              </td>
              <td className="px-6 py-4 text-center">{item.Approval}</td>
              <td className="px-6 py-4 text-center">{item.Request_ID}</td>
              <td className="px-6 py-4 text-center">{item.Email}</td>
              <td className="px-6 py-4 text-center">{item.Date_Modified}</td>
              <td className="px-6 py-4 text-center">
                <button
                  onClick={(e: any) => {
                    e.preventDefault();
                    setName("History_Update");
                    setClicked((prevClicked: any) =>
                      index !== activeRow ? true : !prevClicked
                    );
                    setPoints({
                      x: e.pageX,
                      y: e.pageY,
                    });
                  }}
                  className="relative overflow-hidden rounded-full bg-transparent p-2.5 transition-all duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] active:-translate-y-1 active:scale-x-90 active:scale-y-110"
                >
                  <HiDotsVertical size={23} />
                </button>
              </td>
            </tr>
          ))}
        </>
      )}
    </tbody>
  );
};

export default TableBody;
