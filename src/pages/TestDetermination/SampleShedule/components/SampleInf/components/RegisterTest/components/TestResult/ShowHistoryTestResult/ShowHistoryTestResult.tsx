import { useEffect, useState } from "react";
import Modal from "../../../../../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../../../../../components/Modal/ModalBody";
import ModalHeader from "../../../../../../../../../../components/Modal/ModalHeader";
import { IRegisterTest } from "../../../../../../../../../../interface/RegisterTest";
import {
  TABLE_HEAD_CMA,
  TABLE_HEAD_CT09,
  TABLE_HEAD_FGT,
} from "../../../../../../../../../../interface/ShowHistoryTestResult";
import RegisterTestApi from "../../../../../../../../../../api/RegisterTest/RegisterTest";
import FGT from "./components/FGT/FGT";
import CMA from "./components/CMA/CMA";
import CT09 from "./components/CT09/CT09";
import useContextMenu from "../../../../../../../../../../hook/useContextMenu";
import ExportExcelApi from "../../../../../../../../../../api/ExportExcel/ExportExcel";

type Props = {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  registerTestData: IRegisterTest;
};

const ShowHistoryTestResult = ({
  openModal,
  setOpenModal,
  registerTestData,
}: Props) => {
  const [historyTestResultData, setHistoryTestResultData] = useState<any[]>([]);
  const [page, setPage] = useState<number>(1);
  const [activeSort, setActiveSort] = useState({
    sortField: registerTestData.Form_Type === "FGT" ? "Code" : registerTestData.Form_Type === "CMA" ? "Number" : "ID_Code",
    sortOrder: "asc",
  });
  const [isLoading, setIsLoading] = useState(false);
  const { clicked, setClicked, points, setPoints, name, setName } =
    useContextMenu();

  const fetchGetHistoryTestResult = async () => {
    setIsLoading(false);
    try {
      const response = await RegisterTestApi.getHistoryTestResult(page, {
        registerTestData,
        activeSort,
      });
      if (response.data.status === 200) {
        if (page === 1) {
          setHistoryTestResultData(response.data.data);
        } else {
          setHistoryTestResultData((prev: any[]) => [
            ...prev,
            ...response.data.data,
          ]);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onExportExcel = async () => {
    try {
      let apiCall;
      let fileName;

      if (registerTestData.Form_Type === "FGT") {
        apiCall = ExportExcelApi.getHistoryFGTTestResult;
        fileName = "FGT Report History.xls";
      } else if (registerTestData.Form_Type === "CMA") {
        apiCall = ExportExcelApi.getHistoryCMATestResult;
        fileName = "CMA Report History.xls";
      } else {
        apiCall = ExportExcelApi.getHistoryCT09TestResult;
        fileName = "CT09 Report History.xls";
      }

      const response = await apiCall(registerTestData);

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");

      link.href = url;
      link.setAttribute("download", fileName);

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

    } catch (error: any) {
      console.log(error);
    }
  };

  let testType = null;

  switch (registerTestData.Form_Type) {
    case "FGT":
      testType = (
        <FGT
          header={TABLE_HEAD_FGT}
          data={historyTestResultData}
          page={page}
          setPage={setPage as any}
          activeSort={activeSort}
          setActiveSort={setActiveSort}
          isLoading={isLoading}
          setClicked={setClicked}
          setPoints={setPoints}
          setName={setName}
        />
      );
      break;
    case "CT09":
      testType = (
        <CT09
          header={TABLE_HEAD_CT09}
          data={historyTestResultData}
          page={page}
          setPage={setPage as any}
          activeSort={activeSort}
          setActiveSort={setActiveSort}
          isLoading={isLoading}
          setClicked={setClicked}
          setPoints={setPoints}
          setName={setName}
        />
      );
      break;
    case "CMA":
      testType = (
        <CMA
          header={TABLE_HEAD_CMA}
          data={historyTestResultData}
          page={page}
          setPage={setPage as any}
          activeSort={activeSort}
          setActiveSort={setActiveSort}
          isLoading={isLoading}
          setClicked={setClicked}
          setPoints={setPoints}
          setName={setName}
        />
      );
      break;
    default:
      testType = null;
  }

  useEffect(() => {
    fetchGetHistoryTestResult();
  }, [page]);

  useEffect(() => {
    setPage(1);
    fetchGetHistoryTestResult();
  }, [activeSort, openModal]);

  return (
    <>
      <Modal
        alignModel={"right"}
        openModal={openModal}
        setOpenModal={setOpenModal}
        classNameWidth={
          "w-[850px] !h-[500px] !right-[50px] lg:w-full lg:top-2/4 lg:left-2/4 lg:-translate-y-2/4 lg:-translate-x-2/4 lg:max-h-full lg:right-0"
        }
        classNameRound={"rounded-none"}
      >
        <ModalHeader setOpenModal={setOpenModal}>
          {registerTestData.Form_Type} Report History
        </ModalHeader>
        <ModalBody>{testType}</ModalBody>
      </Modal>

      {clicked && name === "Export_Excel_History" && (
        <div
          style={{
            position: "absolute",
            top: `${points.y}px`,
            left: `${points.x}px`,
            boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px",
            zIndex: 9999,
          }}
          className="flex flex-col gap-2 rounded bg-[#1a2035] p-3 text-white transition-all duration-300 ease-in-out"
        >
          <div
            className="hover:text-[#265fe2] cursor-pointer"
            onClick={onExportExcel}
          >
            Export Excel
          </div>
        </div>
      )}
    </>
  );
};

export default ShowHistoryTestResult;
