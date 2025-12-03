import { useState, useEffect } from "react";
import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import CMA from "./CMA";
import CT09 from "./CT09";
import FGT from "./FGT";
import AttachmentFGT from "./AttachmentFGT/AttachmentFGT";
import { IFGTTestResult } from "../../../../../../../../../interface/FGTTestResult";
import ShowAttachmentFile from "./ShowAttachmentFile/ShowAttachmentFile";
import { ICMATestResult } from "../../../../../../../../../interface/CMATestResult";
import AttachmentCMA from "./AttachmentCMA/AttachmentCMA";
import ShowHistoryTestResult from "./ShowHistoryTestResult/ShowHistoryTestResult";

type Props = {
  titleHeader: string;
  registerTestData: IRegisterTest;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  setRefreshKey: (item: any) => void;
  setGetNameColumn: (column: string) => void;
};

const ShowTestResult = ({
  titleHeader,
  registerTestData,
  openModal,
  setOpenModal,
  setRefreshKey,
}: Props) => {
  const [openModalShowAttachment, setOpenModalShowAttachment] = useState(false);
  const [openModalShowAttachmentCMA, setOpenModalShowAttachmentCMA] =
    useState(false);
  const [modalFile, setModalFile] = useState(false);
  const [nameFile, setNameFile] = useState("");

  const [getMethodData, setGetMethodData] = useState<IFGTTestResult | any>({});
  const [getMethodDataCMA, setGetMethodDataCMA] = useState<
    ICMATestResult | any
  >({});
  const [openHistory, setOpenHistory] = useState(false);

  const showAttachmentFile = (file: string) => {
    if (file) {
      setModalFile(true);
      setNameFile(file);
    }
  };

  const showAttachmentFileCMA = (file: string) => {
    if (file) {
      setModalFile(true);
      setNameFile(file);
    }
  };

  let classNameWidth = "";
  let testType = null;

  switch (titleHeader) {
    case "FGT":
      testType = (
        <FGT
          registerTestData={registerTestData}
          openModal={openModal}
          setOpenModal={setOpenModal}
          openHistory={openHistory}
          setOpenHistory={setOpenHistory}
          openModalShowAttachment={openModalShowAttachment}
          setOpenModalShowAttachment={setOpenModalShowAttachment}
          setGetMethodData={setGetMethodData}
        />
      );
      classNameWidth =
        "w-[900px] lg:w-full lg:top-2/4 lg:left-2/4 lg:-translate-y-2/4 lg:-translate-x-2/4 lg:max-h-full lg:right-0";
      break;
    case "CT09":
      testType = (
        <CT09
          registerTestData={registerTestData}
          openModal={openModal}
          setOpenModal={setOpenModal}
          openHistory={openHistory}
          setOpenHistory={setOpenHistory}
          openModalShowAttachment={openModalShowAttachment}
          setOpenModalShowAttachment={setOpenModalShowAttachment}
          setGetMethodData={setGetMethodData}
        />
      );
      classNameWidth =
        "w-[900px] lg:w-full lg:top-2/4 lg:left-2/4 lg:-translate-y-2/4 lg:-translate-x-2/4 lg:max-h-full lg:right-0";
      break;
    case "CMA":
      testType = (
        <CMA
          registerTestData={registerTestData}
          openModal={openModal}
          setOpenModal={setOpenModal}
          openHistory={openHistory}
          setOpenHistory={setOpenHistory}
          openModalShowAttachmentCMA={openModalShowAttachmentCMA}
          setOpenModalShowAttachmentCMA={setOpenModalShowAttachmentCMA}
          setGetMethodDataCMA={setGetMethodDataCMA}
        />
      );
      classNameWidth =
        "w-[900px] lg:w-full lg:top-2/4 lg:left-2/4 lg:-translate-y-2/4 lg:-translate-x-2/4 lg:max-h-full lg:right-0";
      break;
    default:
      testType = null;
      classNameWidth = "";
  }

  useEffect(() => {
    if (!openModal) {
      setRefreshKey((oldKey: any) => oldKey + 1);
    }
  }, [openModal]);
  return (
    <>
      <Modal
        alignModel={"right"}
        openModal={openModal}
        setOpenModal={setOpenModal}
        classNameWidth={classNameWidth}
        classNameRound={"rounded-none"}
      >
        <ModalBody>{testType}</ModalBody>
      </Modal>

      {/* FGT */}
      <AttachmentFGT
        openModal={openModalShowAttachment}
        setOpenModal={setOpenModalShowAttachment}
        registerTestData={registerTestData}
        getMethodData={getMethodData}
        showAttachmentFile={showAttachmentFile}
      />
      {/* FGT */}

      {/* CMA */}
      <AttachmentCMA
        openModal={openModalShowAttachmentCMA}
        setOpenModal={setOpenModalShowAttachmentCMA}
        registerTestData={registerTestData}
        getMethodDataCMA={getMethodDataCMA}
        showAttachmentFileCMA={showAttachmentFileCMA}
      />
      {/* CMA */}

      <ShowAttachmentFile
        openModal={modalFile}
        setOpenModal={setModalFile}
        nameFile={nameFile}
      />


      {openHistory && (
        <ShowHistoryTestResult
          openModal={openHistory}
          setOpenModal={setOpenHistory}
          registerTestData={registerTestData}
        />
      )}
    </>
  );
};

export default ShowTestResult;
