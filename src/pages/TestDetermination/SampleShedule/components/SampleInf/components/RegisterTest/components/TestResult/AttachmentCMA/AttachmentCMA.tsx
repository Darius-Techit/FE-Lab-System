import { ICMATestResult } from "../../../../../../../../../../interface/CMATestResult";
import { IRegisterTest } from "../../../../../../../../../../interface/RegisterTest";
import { useState, useRef, useCallback, useEffect } from "react";
import Webcam from "react-webcam";
import Button from "../../../../../../../../../../components/common/Button";
import Modal from "../../../../../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../../../../../components/Modal/ModalBody";
import ModalHeader from "../../../../../../../../../../components/Modal/ModalHeader";
import Typography from "../../../../../../../../../../components/common/Typography";
import Webcamera from "../../../../../../../../../../components/common/Webcamera";
import RegisterTestApi from "../../../../../../../../../../api/RegisterTest/RegisterTest";
import { Toast } from "../../../../../../../../../../utils/helper/Toasts";
import { base64ToFile } from "../../../../../../../../../../utils/helper/base64";
import Detail from "./components/Detail";

import { IAttachmentFGT } from "../../../../../../../../../../interface/FGTAttachment";
import { FaCameraRetro } from "react-icons/fa";
import UploadMultiple from "../../../../../../../../../../components/common/UploadMultiple";

type Props = {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  registerTestData: IRegisterTest;
  getMethodDataCMA: ICMATestResult;
  showAttachmentFileCMA: (item: string) => void;
};

const AttachmentCMA = ({
  openModal,
  setOpenModal,
  registerTestData,
  getMethodDataCMA,
  showAttachmentFileCMA,
}: Props) => {
  const webcamRef = useRef<Webcam | any>(null);
  const [isHideFunction, setIsHideFunction] = useState(false);
  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const [attachmentFileList, setAttachmentFileList] = useState<
    IAttachmentFGT[]
  >([]);
  const [photoList, setPhotoList] = useState<IAttachmentFGT[]>([]);
  const [refreshKey, setRefreshKey] = useState<number>(0);

  const [resetKeys, setResetKeys] = useState<Record<string, number>>({
    File: 0,
    Photo: 0,
  });

  const handleChangeUploadFile = async (e: any) => {
    const files = e.target.files;

    let count = 0;
    if (files) {
      for (let i = 0; i < files.length; i++) {
        count++;
        await RegisterTestApi.uploadAttachmentFileCMA(files[i], {
          ID_Register_Test: registerTestData.ID_Register_Test,
          Method_Name: getMethodDataCMA.Method_Name,
          Lab_No: registerTestData.Lab_No,
        });
      }
    }

    if (count === files.length) {
      setRefreshKey((oldKey: any) => oldKey + 1);
      const updatedKeys: Record<string, number> = {};
      const fileFields = Object.keys(resetKeys);
      fileFields.forEach((field) => {
        updatedKeys[field] = resetKeys[field] + 1;
      });

      setResetKeys(updatedKeys);
      Toast.fire({
        icon: "success",
        title: "Uploaded successfully!",
      });
    } else {
      Toast.fire({
        icon: "error",
        title: "Data Error!",
      });
    }
  };

  const capturePhoto = useCallback(async () => {
    if (webcamRef) {
      const imageSrc = webcamRef.current.getScreenshot();

      const imgFile = base64ToFile(imageSrc, "Webcam.jpeg");

      if (imgFile && registerTestData && getMethodDataCMA) {
        const response = await RegisterTestApi.webcamCMA(imgFile, {
          ID_Register_Test: registerTestData.ID_Register_Test,
          Method_Name: getMethodDataCMA.Method_Name,
          Lab_No: registerTestData.Lab_No,
        });

        if (response.data.status === 200) {
          setRefreshKey((oldKey: any) => oldKey + 1);
          setIsWebcamActive(false);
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
      }
    }
  }, [webcamRef, registerTestData, getMethodDataCMA]);

  const getAttachmentFileList = async (data: any) => {
    try {
      const response = await RegisterTestApi.getAttachmentFileCMA(data);
      if (response.data.status === 200) {
        if (data.File_Type === "Picture") {
          setPhotoList(response.data.data);
        } else {
          setAttachmentFileList(response.data.data);
        }
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const checkConfirm = async (ID_Register_Test: string, Lab_No: string) => {
    try {
      const response = await RegisterTestApi.checkConfirmCMA(
        ID_Register_Test,
        Lab_No
      );
      if (response.data.status === 200) {
        setIsHideFunction(response.data.data ? true : false);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (
      Object.keys(registerTestData).length !== 0 &&
      Object.keys(getMethodDataCMA).length !== 0
    ) {
      checkConfirm(registerTestData.ID_Register_Test, registerTestData.Lab_No);
      getAttachmentFileList({
        ID_Register_Test: registerTestData.ID_Register_Test,
        Method_Name: getMethodDataCMA.Method_Name,
        Lab_No: registerTestData.Lab_No,
        File_Type: "Picture",
      });

      getAttachmentFileList({
        ID_Register_Test: registerTestData.ID_Register_Test,
        Method_Name: getMethodDataCMA.Method_Name,
        Lab_No: registerTestData.Lab_No,
        File_Type: "File",
      });
    }
  }, [registerTestData, getMethodDataCMA, refreshKey]);
  return (
    <>
      <Modal
        alignModel={"center"}
        openModal={openModal}
        setOpenModal={setOpenModal}
        classNameWidth={"w-[800px]"}
      >
        <ModalHeader setOpenModal={setOpenModal}>ATTACHMENT</ModalHeader>
        <ModalBody>
          <div className="relative max-h-[460px] overflow-x-auto">
            {/* Upload File */}
            <Typography name="Upload File" className="text-base" />
            {!isHideFunction && (
              <div className="!mt-2">
                <UploadMultiple
                  name="Upload_File"
                  onChange={(e) => handleChangeUploadFile(e)}
                  multiple={true}
                  fileTypes={" .pdf"}
                  resetKey={resetKeys.File}
                />
              </div>
            )}

            <div>
              <Detail
                data={attachmentFileList}
                setRefreshKey={setRefreshKey}
                showAttachmentFile={showAttachmentFileCMA}
                isHideFunction={isHideFunction}
              />
            </div>
            {/* Upload File */}
            {/* Upload Photo */}
            <Typography name="Upload Photo" className="text-base mt-5" />
            {!isHideFunction && (
              <div className="!mt-2 grid grid-cols-12 gap-1">
                <div className="col-span-11">
                  <UploadMultiple
                    name="Upload_Photo"
                    onChange={(e) => handleChangeUploadFile(e)}
                    multiple={true}
                    fileTypes={" .jpg,.jpeg,.png"}
                    resetKey={resetKeys.Photo}
                  />
                </div>
                <div className="flex justify-center">
                  <button
                    // className="w-full cursor-pointer text-white bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-amber-300 dark:focus:ring-amber-800 shadow-lg shadow-amber-500/50 dark:shadow-lg dark:shadow-amber-800/80 font-medium rounded-lg text-sm px-1 py-2.5 text-center mt-6"
                    className="cursor-pointer"
                    onClick={() => setIsWebcamActive(!isWebcamActive)}
                  >
                    <FaCameraRetro size={35} />
                  </button>
                </div>
              </div>
            )}
            <div>
              <Detail
                data={photoList}
                setRefreshKey={setRefreshKey}
                showAttachmentFile={showAttachmentFileCMA}
                isHideFunction={isHideFunction}
              />
            </div>
          </div>

          {isWebcamActive && (
            <Webcamera
              isWebcamActive={isWebcamActive}
              setIsWebcamActive={setIsWebcamActive}
              ref={webcamRef}
              capturePhoto={capturePhoto}
            />
          )}

          {/* Upload Photo */}
        </ModalBody>
        <div className="flex gap-2 justify-end items-center p-4 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
          <Button
            label={"Finish"}
            type="button"
            onClick={() => setOpenModal(false)}
            className="bg-[#28a745]  hover:bg-[#28a745]/90 focus:ring-red-400/60"
          />
        </div>
      </Modal>
    </>
  );
};

export default AttachmentCMA;
