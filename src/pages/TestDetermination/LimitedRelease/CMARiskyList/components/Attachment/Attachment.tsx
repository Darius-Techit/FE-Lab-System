import { useEffect, useState } from "react";
import Modal from "../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import { swalWithBootstrapButtons, Toast } from "../../../../../../utils/helper/Toasts";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";
import { BsThreeDotsVertical } from "react-icons/bs";
import EXCEL_ICON from "../../../../../../assets/icons/Excel.png";
import WORD_ICON from "../../../../../../assets/icons/Word.png";
import PPT_ICON from "../../../../../../assets/icons/PowerPoint.png";
import PDF_ICON from "../../../../../../assets/icons/PDF.png";
import useContextMenuLeft from "../../../../../../hook/useContextMenuLeft";
import Typography from "../../../../../../components/common/Typography";
import { FaRegTrashCan } from "react-icons/fa6";
import { PiExport } from "react-icons/pi";
import { ConvertAllDate } from "../../../../../../utils/helper/convert";
import { IAttachmentFileCMARiskyList, ILimitedReleaseCMARiskyList } from "../../../../../../interface/CMARiskyList";

type Props = {
  dataCMARiskyList: ILimitedReleaseCMARiskyList;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};
const Attachment = ({ dataCMARiskyList, getNameColumn, setGetNameColumn }: Props) => {
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [attchmentFileCMARiskyList, setAttachmentFileCMARiskyList] =
    useState<IAttachmentFileCMARiskyList[]>([]);
  const [
    getChooseRowAttchmentFileCMARiskyList,
    setGetChooseRowAttchmentFileCMARiskyList,
  ] = useState<IAttachmentFileCMARiskyList | any>({});
  const [refreshKeyAttachmentFile, setRefreshKeyAttachmentFile] =
    useState<number>(0);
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

  const fetchAttachmentFileCMARiskyList = async () => {
    try {
      const response =
        await LimitedReleaseApi.getAttachmentFileCMARiskyList({
          ...dataCMARiskyList
        });

      if (response.status === 201) {
        setAttachmentFileCMARiskyList(response.data.data);
      }
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };

  const onUploadFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    try {
      const files = e.target.files;

      if (files) {
        for (let i = 0; i < files.length; i++) {
          await LimitedReleaseApi.uploadAttachmentFileCMARiskyList(files[i], {
            ID_Register_Test: dataCMARiskyList.ID_Register_Test,
            Lab_No: dataCMARiskyList.Lab_No,
          });
        }
        setRefreshKeyAttachmentFile((oldKey: any) => oldKey + 1);
        return Toast.fire({
          icon: "success",
          title: "Uploaded successfully!",
        });
      }

    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };

  const onExportFile = (file: string, name: string) => {
    const fileUrl = `${import.meta.env.VITE_URLS
      }file-url/get-limited-release-attachment-cma-risky-list?Attachment=${file}`;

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

  const onDeleteAttachmentFileCMARiskyList = async (
    ID: string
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
                await LimitedReleaseApi.removeAttachmentFileCMARiskyList(
                  ID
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

  useEffect(() => {
    if (getNameColumn === "Attachment_Name") {
      fetchAttachmentFileCMARiskyList()
      setGetNameColumn("");
      setOpenModal(true);
    }
  }, [getNameColumn, dataCMARiskyList]);

  useEffect(() => {
    fetchAttachmentFileCMARiskyList()
  }, [refreshKeyAttachmentFile])

  useEffect(() => {
    if (!openModal) {
      setGetNameColumn("");
    }
  }, [openModal]);

  return (
    <>
      <Modal
        alignModel="right"
        openModal={openModal}
        setOpenModal={setOpenModal}
        style={{ width: "400px" }}
      >
        <ModalHeader setOpenModal={setOpenModal}>Attachment</ModalHeader>
        <ModalBody>
          <div className="h-[50px] bg-[#c8e8fd] mt-[5px] px-5 py-4 tracking-wider">
            Code: {dataCMARiskyList.Code}
          </div>
          <div className="relative h-screen flex flex-col">
            <div className="h-[60vh] overflow-y-auto flex flex-col gap-2">
              {attchmentFileCMARiskyList.map(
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
                          setGetChooseRowAttchmentFileCMARiskyList(
                            itemAttachmentFile
                          );
                        }}
                      />
                    </div>
                  </a>
                )
              )}
            </div>

            <div
              ref={contextMenuRef}
              className={`${clicked ? "block " : "hidden "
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
                      getChooseRowAttchmentFileCMARiskyList.File,
                      getChooseRowAttchmentFileCMARiskyList.File_Name
                    )
                  }
                  className="flex flex-row gap-2 items-center hover:text-[#265fe2] cursor-pointer text-[12px]"
                >
                  <PiExport size={18} /> Export File
                </div>

                <div
                  className="flex flex-row gap-2 items-center hover:text-[#265fe2] cursor-pointer text-[12px]"
                  onClick={() =>
                    onDeleteAttachmentFileCMARiskyList(
                      getChooseRowAttchmentFileCMARiskyList.ID
                    )
                  }
                >
                  <FaRegTrashCan size={18} /> Delete
                </div>
              </div>
            </div>

          </div>
        </ModalBody>
        <label className="cursor-pointer fixed bottom-[20px] left-1/2 -translate-x-1/2 text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">
          Attachment File
          <input
            className="hidden"
            type="file"
            multiple
            accept={".xls,.xlsx,.doc,.docx,.ppt,.pptx,.pdf"}
            onChange={(e) => onUploadFile(e)}
          />
        </label>
      </Modal>
    </>
  )
}

export default Attachment
