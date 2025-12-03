import React, { useEffect, useState } from "react";
import { FootwearStandardAttachmentProps } from "../../../utils/props/FootwearStandard";
import Typography from "../../common/Typography";
import Modal from "../../Modal/Modal";
import ModalBody from "../../Modal/ModalBody";
import ModalHeader from "../../Modal/ModalHeader";
import ModalFooter from "../../Modal/ModalFooter";
import Input from "../../common/Input";
import Select from "../../common/Select";
import FootwearStandardTabs from "./FootwearStandardTabs/FootwearStandardTabs";

import EXCEL_ICON from "../../../assets/icons/Excel.png";
import WORD_ICON from "../../../assets/icons/Word.png";
import PPT_ICON from "../../../assets/icons/PowerPoint.png";
import PDF_ICON from "../../../assets/icons/PDF.png";

import {
  FOOTWEAR_STANDARD_ATTACHMENT_FILE_TYPES,
  FOOTWEAR_STANDARD_ATTACHMENT_SORT,
  FOOTWEAR_STANDARD_TABS,
  FOOTWEAR_STANDARD_VERSION,
} from "../../../utils/contanst/FootwearStandard";
import useContextMenuLeft from "../../../hook/useContextMenuLeft";
import {
  IAttachmentFileFootwearStandard,
  IFootwearStandard,
} from "../../../utils/interface/FootwearStandard";
import { swalWithBootstrapButtons, Toast } from "../../../utils/helper/Toasts";

import FootwearStandardApi from "../../../api/FootwearStandard/FootwearStandard";
import { ConvertAllDate } from "../../../utils/helper/convert";
import { useAppSelector } from "../../../hook/useAppSelector";
import { RootState } from "../../../store";

import { BsThreeDotsVertical } from "react-icons/bs";
import { PiExport } from "react-icons/pi";
import { RiDragMoveFill } from "react-icons/ri";
import { FaRegTrashCan } from "react-icons/fa6";

import { useFormik } from "formik";

const FootwearStandardAttachment = ({
  modal,
  setModal,
  data,
}: FootwearStandardAttachmentProps) => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [attchmentFileFootwearStandard, setAttachmentFileFootwearStandard] =
    useState<IAttachmentFileFootwearStandard[]>([]);
  const [typeChoose, setTypeChoose] = useState(FOOTWEAR_STANDARD_TABS[0].state);
  const [refreshKeyAttachmentFile, setRefreshKeyAttachmentFile] =
    useState<number>(0);
  const [sort, setSort] = useState(FOOTWEAR_STANDARD_ATTACHMENT_SORT[0].value);
  const [
    getChooseRowAttchmentFileFootwearStandard,
    setGetChooseRowAttchmentFileFootwearStandard,
  ] = useState<IAttachmentFileFootwearStandard | any>({});
  const [
    modalMoveOnAttachmentFileFootwearStandard,
    setModalMoveOnAttachmentFileFootwearStandard,
  ] = useState<boolean>(false);

  const fetchAttachmentFileFootwearStandardList = async () => {
    try {
      const response =
        await FootwearStandardApi.getAttachmentFileFootwearStandardList({
          ...data,
          Version: typeChoose,
          Sort: sort,
        });

      if (response.status === 201) {
        setAttachmentFileFootwearStandard(response.data.data);
      }
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };

  useEffect(() => {
    fetchAttachmentFileFootwearStandardList();
  }, [refreshKeyAttachmentFile, typeChoose, sort]);

  // ACTION
  const onUploadFile = async (
    e: React.ChangeEvent<HTMLInputElement>,
    data: IFootwearStandard
  ) => {
    try {
      const file = e.target.files?.[0];

      if (file) {
        const parts = file.name.split(".");
        const checkFile = parts[parts.length - 1];

        if (
          ["xls", "xlsx", "doc", "docx", "ppt", "pptx", "pdf"].includes(
            checkFile
          )
        ) {
          const response = await FootwearStandardApi.uploadFileFootwearStandard(
            {
              ...data,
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
      default:
        return "";
    }
  };

  const { contextMenuRef, clicked, setClicked, points, setPoints } =
    useContextMenuLeft();

  const onMoveOnAttachmentFileFootwearStandard = (
    data: IAttachmentFileFootwearStandard
  ) => {
    if (data) {
      formikMoveOn.setFieldValue("ID", data.ID ? data.ID : "");
      formikMoveOn.setFieldValue(
        "Document_ID",
        data.Document_ID ? data.Document_ID : ""
      );
      formikMoveOn.setFieldValue("Version", data.Version ? data.Version : "");

      setModalMoveOnAttachmentFileFootwearStandard(
        !modalMoveOnAttachmentFileFootwearStandard
      );
    }
  };

  const onDeleteAttachmentFileFootwearStandard = async (
    ID: string,
    Document_ID: string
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
                await FootwearStandardApi.removeAttachmentFileFootwearStandard(
                  ID,
                  Document_ID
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
      Document_ID: "",
      Version: "",
    },
    onSubmit: async (data) => {
      try {
        const response =
          await FootwearStandardApi.moveOnAttachmentFileFootwearStandard(data);

        if (response.status === 201) {
          setClicked((prevClicked: any) => !prevClicked);
          setRefreshKeyAttachmentFile((oldKey: any) => oldKey + 1);
          setModalMoveOnAttachmentFileFootwearStandard(
            !modalMoveOnAttachmentFileFootwearStandard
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
    }file-url/get-attachment-file-footwear-standard?Attachment=${file}`;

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
          <FootwearStandardTabs
            customClassNameTabs={"-!mt-0"}
            data={FOOTWEAR_STANDARD_TABS}
            active={typeChoose}
            setActive={setTypeChoose}
          />

          <div className="h-[50px] bg-[#c8e8fd] mt-[5px] px-5 py-4 tracking-wider">
            Document ID: {data.Document_ID}
          </div>

          <div className="flex flex-row justify-between items-center">
            <div>Filters By: </div>
            <div className="cursor-pointer transition-all duration-300 ease-in-out hover:text-blue-600">
              <Select
                label=""
                name="Sort"
                options={FOOTWEAR_STANDARD_ATTACHMENT_SORT}
                onChange={(e) => setSort(e.target.value)}
              />
            </div>
          </div>

          <div className="relative h-screen flex flex-col">
            <div className="h-[60vh] overflow-y-auto flex flex-col gap-2">
              {attchmentFileFootwearStandard.map(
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
                          setGetChooseRowAttchmentFileFootwearStandard(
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
                  accept={FOOTWEAR_STANDARD_ATTACHMENT_FILE_TYPES}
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
                    getChooseRowAttchmentFileFootwearStandard.File,
                    getChooseRowAttchmentFileFootwearStandard.File_Name
                  )
                }
                className="flex flex-row gap-2 items-center hover:text-[#265fe2] cursor-pointer text-[12px]"
              >
                <PiExport size={18} /> Export File
              </div>
              <div
                className="flex flex-row gap-2 items-center hover:text-[#265fe2] cursor-pointer text-[12px]"
                onClick={() =>
                  onMoveOnAttachmentFileFootwearStandard(
                    getChooseRowAttchmentFileFootwearStandard
                  )
                }
              >
                <RiDragMoveFill size={18} /> Move On
              </div>
              <div
                className="flex flex-row gap-2 items-center hover:text-[#265fe2] cursor-pointer text-[12px]"
                onClick={() =>
                  onDeleteAttachmentFileFootwearStandard(
                    getChooseRowAttchmentFileFootwearStandard.ID,
                    getChooseRowAttchmentFileFootwearStandard.Document_ID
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
      {modalMoveOnAttachmentFileFootwearStandard && (
        <Modal
          alignModel="center"
          classNameWidth="w-[350px]"
          openModal={modalMoveOnAttachmentFileFootwearStandard}
          setOpenModal={setModalMoveOnAttachmentFileFootwearStandard}
        >
          <form onSubmit={formikMoveOn.handleSubmit}>
            <ModalHeader
              setOpenModal={setModalMoveOnAttachmentFileFootwearStandard}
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
                    getChooseRowAttchmentFileFootwearStandard.File_Name.split(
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
                  options={FOOTWEAR_STANDARD_VERSION}
                  value={formikMoveOn.values.Version}
                  classNameLabel="mb-3"
                  onChange={formikMoveOn.handleChange}
                />
              </div>
            </ModalBody>
            <ModalFooter
              setOpenModal={setModalMoveOnAttachmentFileFootwearStandard}
            />
          </form>
        </Modal>
      )}
      {/* MOVE ON ATTACHMENT FILE */}
    </React.Fragment>
  );
};

export default FootwearStandardAttachment;
