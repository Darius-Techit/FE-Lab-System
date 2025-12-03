import React, { useEffect, useState } from "react";
import { AnnouncementFromCustomerAttachmentProps } from "../../../utils/props/AnnouncementFromCustomer";
import Input from "../../common/Input";
import Typography from "../../common/Typography";
import Modal from "../../Modal/Modal";
import ModalHeader from "../../Modal/ModalHeader";
import ModalBody from "../../Modal/ModalBody";
import ModalFooter from "../../Modal/ModalFooter";
import AlignmentWithCustomerTabs from "../AlignmentWithCustomer/AlignmnetWithCustomerTabs/AlignmentWithCustomerTabs";
import {
  ANNOUNCEMENT_FROM_CUSTOMER_ATTACHMENT_FILE_TYPES,
  ANNOUNCEMENT_FROM_CUSTOMER_ATTACHMENT_SORT,
  ANNOUNCEMENT_FROM_CUSTOMER_TABS,
  ANNOUNCEMENT_FROM_CUSTOMER_VERSION,
} from "../../../utils/contanst/AnnouncementFromCustomer";
import Select from "../../common/Select";
import { useAppSelector } from "../../../hook/useAppSelector";
import { RootState } from "../../../store";
import {
  IAnnouncementFromCustomer,
  IAttachmentFileAnnouncementFromCustomer,
} from "../../../utils/interface/AnnouncementFromCustomer";

import EXCEL_ICON from "../../../assets/icons/Excel.png";
import WORD_ICON from "../../../assets/icons/Word.png";
import PPT_ICON from "../../../assets/icons/PowerPoint.png";
import PDF_ICON from "../../../assets/icons/PDF.png";
import MAIL_ICON from "../../../assets/icons/Email.png";

import { useFormik } from "formik";
import { swalWithBootstrapButtons, Toast } from "../../../utils/helper/Toasts";
import useContextMenuLeft from "../../../hook/useContextMenuLeft";

import AnnouncementWithCustomerApi from "../../../api/AnnouncementFromCustomer/AnnouncementFromCustomer";
import { BsThreeDotsVertical } from "react-icons/bs";
import { PiExport } from "react-icons/pi";
import { FaRegTrashCan } from "react-icons/fa6";
import { RiDragMoveFill } from "react-icons/ri";
import { ConvertAllDate } from "../../../utils/helper/convert";

const AnnouncementFromCustomerAttachment = ({
  modal,
  setModal,
  data,
}: AnnouncementFromCustomerAttachmentProps) => {
  const { user } = useAppSelector((state: RootState) => state.authState);
  const [
    attchmentFileAnnouncementFromCustomer,
    setAttachmentAnnouncementFromCustomer,
  ] = useState<IAttachmentFileAnnouncementFromCustomer[]>([]);
  const [typeChoose, setTypeChoose] = useState(
    ANNOUNCEMENT_FROM_CUSTOMER_TABS[0].state
  );
  const [refreshKeyAttachmentFile, setRefreshKeyAttachmentFile] =
    useState<number>(0);
  const [sort, setSort] = useState(
    ANNOUNCEMENT_FROM_CUSTOMER_ATTACHMENT_SORT[0].value
  );
  const [
    getChooseRowAttchmentFileAnnouncementFromCustomer,
    setGetChooseRowAttchmentFileAnnouncementFromCustomer,
  ] = useState<IAttachmentFileAnnouncementFromCustomer | any>({});
  const [
    modalMoveOnAttachmentAnnouncementFromCustomer,
    setModalMoveOnAttachmentFileAnnouncementFromCustomer,
  ] = useState<boolean>(false);

  const fetchAttachmentFileAnnouncementFromCustomer = async () => {
    try {
      const response =
        await AnnouncementWithCustomerApi.getAttachmentFileAnnouncementFromCustomerList(
          {
            ...data,
            Version: typeChoose,
            Sort: sort,
          }
        );

      if (response.status === 201) {
        setAttachmentAnnouncementFromCustomer(response.data.data);
      }
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };

  useEffect(() => {
    fetchAttachmentFileAnnouncementFromCustomer();
  }, [refreshKeyAttachmentFile, typeChoose, sort]);

  // ACTION
  const onUploadFile = async (
    e: React.ChangeEvent<HTMLInputElement>,
    data: IAnnouncementFromCustomer
  ) => {
    try {
      const file = e.target.files?.[0];

      if (file) {
        const parts = file.name.split(".");
        const checkFile = parts[parts.length - 1];

        if (
          ["xls", "xlsx", "doc", "docx", "ppt", "pptx", "pdf", "msg"].includes(
            checkFile
          )
        ) {
          const response =
            await AnnouncementWithCustomerApi.uploadFileAnnouncementFromCustomer(
              {
                ...data,
                ID_Announcement_From_Customer: data.ID,
                Version: typeChoose,
                file: file,
                File_Name: file.name,
              }
            );
          if (response.status === 201) {
            setRefreshKeyAttachmentFile((oldKey: any) => oldKey + 1);
            return Toast.fire({
              icon: "success",
              title: response.data.message,
            });
          } else {
            return Toast.fire({
              icon: "error",
              title: response.data.message,
            });
          }
        } else {
          return Toast.fire({
            icon: "error",
            title: "Please upload a file!",
          });
        }
      }
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };

  const checkTypeFile = (item: string) => {
    const fileExtension = item.split(".").pop()?.toLowerCase();
    switch (fileExtension) {
      case "xls":
      case "xlsx":
        return EXCEL_ICON;
      case "doc":
      case "docx":
        return WORD_ICON;
      case "ppt":
      case "pptx":
        return PPT_ICON;
      case "pdf":
        return PDF_ICON;
      case "msg":
        return MAIL_ICON;
      default:
        return "";
    }
  };

  const { contextMenuRef, clicked, setClicked, points, setPoints } =
    useContextMenuLeft();

  const onMoveOnAttachmentFileAnnouncementFromCustomer = (
    data: IAttachmentFileAnnouncementFromCustomer
  ) => {
    if (data) {
      formikMoveOn.setFieldValue("ID", data.ID ? data.ID : "");
      formikMoveOn.setFieldValue(
        "ID_Announcement_From_Customer",
        data.ID_Announcement_From_Customer
          ? data.ID_Announcement_From_Customer
          : ""
      );
      formikMoveOn.setFieldValue("Version", data.Version ? data.Version : "");

      setModalMoveOnAttachmentFileAnnouncementFromCustomer(
        !modalMoveOnAttachmentAnnouncementFromCustomer
      );
    }
  };

  const onDeleteAttachmentFileAnnouncementFromCustomer = async (
    ID: string,
    ID_Announcement_From_Customer: string
  ) => {
    try {
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          text: "You won't be able to recover this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, delete it!",
          cancelButtonText: "No, cancel",
          reverseButtons: true,
        })
        .then(async (result) => {
          if (result.isConfirmed) {
            try {
              const response =
                await AnnouncementWithCustomerApi.removeAttachmentFileAnnouncementFromCustomer(
                  ID,
                  ID_Announcement_From_Customer
                );
              if (response.status === 200) {
                swalWithBootstrapButtons.fire({
                  title: "Delete",
                  text: response.data.message,
                  icon: "success",
                });
                setClicked((prevClicked: any) => !prevClicked);
                setRefreshKeyAttachmentFile((oldKey: any) => oldKey + 1);
              } else {
                swalWithBootstrapButtons.fire({
                  title: "Error",
                  text: response.data.message,
                  icon: "error",
                });
              }
            } catch (error: any) {
              Toast.fire({
                icon: "error",
                title: error.response.data.message,
              });
            }
          }
        });
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };

  const formikMoveOn = useFormik({
    initialValues: {
      ID: "",
      ID_Announcement_From_Customer: "",
      Version: "",
    },
    onSubmit: async (data) => {
      try {
        const response =
          await AnnouncementWithCustomerApi.moveOnAttachmentFileAnnouncementFromCustomer(
            data
          );
        if (response.status === 201) {
          setClicked((prevClicked: any) => !prevClicked);
          setRefreshKeyAttachmentFile((oldKey: any) => oldKey + 1);
          setModalMoveOnAttachmentFileAnnouncementFromCustomer(
            !modalMoveOnAttachmentAnnouncementFromCustomer
          );
          Toast.fire({
            icon: "success",
            title: response.data.message,
          });
        } else {
          Toast.fire({
            icon: "error",
            title: response.data.message,
          });
        }
      } catch (error: any) {
        Toast.fire({
          icon: "error",
          title: error.response.data.message,
        });
      }
    },
  });

  const onExportFile = (file: string, name: string) => {
    const fileUrl = `${
      import.meta.env.VITE_URLS
    }file-url/get-attachment-file-announcement-from-customer?Attachment=${file}`;

    fetch(fileUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.blob();
      })
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${name}`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
      })
      .catch((error) => {
        console.error("There was a problem with the fetch operation:", error);
      });
  };
  // ACTION

  return (
    <React.Fragment>
      <Modal
        alignModel="right"
        classNameWidth="w-[400px]"
        openModal={modal}
        setOpenModal={setModal}
      >
        <ModalHeader setOpenModal={setModal}>Attachments</ModalHeader>
        <ModalBody className="relative">
          <AlignmentWithCustomerTabs
            customClassNameTabs={"-!mt-0"}
            data={ANNOUNCEMENT_FROM_CUSTOMER_TABS}
            active={typeChoose}
            setActive={setTypeChoose}
          />

          <div className="h-[50px] bg-[#c8e8fd] mt-[5px] px-5 py-4 tracking-wider">
            No: {data.No}
          </div>

          <div className="flex flex-row justify-between items-center">
            <div>Filters By: </div>
            <div className="cursor-pointer transition-all duration-300 ease-in-out hover:text-blue-600">
              <Select
                label=""
                name="Sort"
                options={ANNOUNCEMENT_FROM_CUSTOMER_ATTACHMENT_SORT}
                onChange={(e) => setSort(e.target.value)}
              />
            </div>
          </div>

          <div className="relative h-screen flex flex-col">
            <div className="h-[60vh] overflow-y-auto flex flex-col gap-2">
              {attchmentFileAnnouncementFromCustomer.map(
                (itemAttachmentFile, indexAttachmentFile: number) => (
                  <a
                    className="grid grid-cols-4 gap-3"
                    key={indexAttachmentFile}
                  >
                    <div className="box-border px-2 py-3 bg-[#f2f2f2] cursor-pointer">
                      <img
                        src={checkTypeFile(itemAttachmentFile.File_Name)}
                        alt="Excel"
                        className="block m-auto w-[50px] object-cover"
                      />
                    </div>
                    <div className="col-span-3 flex flex-row items-center justify-between">
                      <div>
                        <div className="truncate w-[250px]">
                          {itemAttachmentFile.File_Name.split(".")[0]}
                        </div>
                        <div>Created by: {itemAttachmentFile.User_Name}</div>
                        <div>
                          Dated by:{" "}
                          {ConvertAllDate(itemAttachmentFile.Dated_User)}
                        </div>
                      </div>

                      <BsThreeDotsVertical
                        size={23}
                        className="transition-all duration-300 ease-in-out cursor-pointer"
                        onClick={(e: any) => {
                          e.preventDefault();
                          setClicked((prevClicked: any) => !prevClicked);
                          setPoints({
                            x: e.pageX,
                            y: e.pageY,
                          });
                          setGetChooseRowAttchmentFileAnnouncementFromCustomer(
                            itemAttachmentFile
                          );
                        }}
                      />
                    </div>
                  </a>
                )
              )}
            </div>
          </div>

          {/* ATTACHMENT FILE */}
          {(user.department === import.meta.env.VITE_LAB ||
            user.department === import.meta.env.VITE_IT) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
              <label className="cursor-pointer fixed bottom-[20px] left-1/2 -translate-x-1/2 text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">
                Attachment File
                <input
                  className="hidden"
                  type="file"
                  accept={ANNOUNCEMENT_FROM_CUSTOMER_ATTACHMENT_FILE_TYPES}
                  onChange={(e) => onUploadFile(e, data)}
                />
              </label>
            )}
          {/* ATTACHMENT FILE */}

          {/* SETTINGS */}
          <div
            ref={contextMenuRef}
            className={`${
              clicked ? "block " : "hidden "
            } transition-all ease-out duration-300 overflow-y-auto overflow-x-hidden fixed top-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%)] max-h-full`}
          >
            <div
              style={{
                position: "absolute",
                top: `${points.y - 30}px`,
                right: `10px`,
                boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px",
                width: "120px",
              }}
              className="flex flex-col gap-2 rounded bg-white p-3 transition-all duration-300 ease-in-out"
            >
              <Typography
                name="Setting"
                className="text-sm font-bold tracking-wider"
              />
              <div
                onClick={() =>
                  onExportFile(
                    getChooseRowAttchmentFileAnnouncementFromCustomer.File,
                    getChooseRowAttchmentFileAnnouncementFromCustomer.File_Name
                  )
                }
                className="flex flex-row gap-2 items-center hover:text-[#265fe2] cursor-pointer text-[12px]"
              >
                <PiExport size={18} /> Export File
              </div>
              <div
                className="flex flex-row gap-2 items-center hover:text-[#265fe2] cursor-pointer text-[12px]"
                onClick={() =>
                  onMoveOnAttachmentFileAnnouncementFromCustomer(
                    getChooseRowAttchmentFileAnnouncementFromCustomer
                  )
                }
              >
                <RiDragMoveFill size={18} /> Move On
              </div>
              <div
                className="flex flex-row gap-2 items-center hover:text-[#265fe2] cursor-pointer text-[12px]"
                onClick={() =>
                  onDeleteAttachmentFileAnnouncementFromCustomer(
                    getChooseRowAttchmentFileAnnouncementFromCustomer.ID,
                    getChooseRowAttchmentFileAnnouncementFromCustomer.ID_Announcement_From_Customer
                  )
                }
              >
                <FaRegTrashCan size={18} /> Delete
              </div>
            </div>
          </div>
          {/* SETTINGS */}
        </ModalBody>
      </Modal>

      {/* MOVE ON ATTACHMENT FILE */}
      {modalMoveOnAttachmentAnnouncementFromCustomer && (
        <Modal
          alignModel="center"
          classNameWidth="w-[350px]"
          openModal={modalMoveOnAttachmentAnnouncementFromCustomer}
          setOpenModal={setModalMoveOnAttachmentFileAnnouncementFromCustomer}
        >
          <form onSubmit={formikMoveOn.handleSubmit}>
            <ModalHeader
              setOpenModal={
                setModalMoveOnAttachmentFileAnnouncementFromCustomer
              }
            >
              Move On
            </ModalHeader>
            <ModalBody>
              <div>
                <Input
                  label={"File Name"}
                  type="text"
                  name="File_Name"
                  classNameLabel="mb-3"
                  value={
                    getChooseRowAttchmentFileAnnouncementFromCustomer.File_Name.split(
                      "."
                    )[0]
                  }
                  readonly
                />
              </div>
              <div>
                <Select
                  label="Move On"
                  name="Version"
                  options={ANNOUNCEMENT_FROM_CUSTOMER_VERSION}
                  value={formikMoveOn.values.Version}
                  classNameLabel="mb-3"
                  onChange={formikMoveOn.handleChange}
                />
              </div>
            </ModalBody>
            <ModalFooter
              setOpenModal={
                setModalMoveOnAttachmentFileAnnouncementFromCustomer
              }
            />
          </form>
        </Modal>
      )}
      {/* MOVE ON ATTACHMENT FILE */}
    </React.Fragment>
  );
};

export default AnnouncementFromCustomerAttachment;
