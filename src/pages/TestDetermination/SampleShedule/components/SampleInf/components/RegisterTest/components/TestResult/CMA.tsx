import { useEffect, useState } from "react";
import {
  ICMATestResult,
  ICMATestResultChild,
  IRegisterTestCMA,
} from "../../../../../../../../../interface/CMATestResult";
import Button from "../../../../../../../../../components/common/Button";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import { useAppSelector } from "../../../../../../../../../hook/useAppSelector";
import { RootState } from "../../../../../../../../../store";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
import HGT49052016 from "./FormCMA/HGT49052016";
import FormCMA from "./FormCMA/FormCMA";
import {
  swalWithBootstrapButtons,
  Toast,
} from "../../../../../../../../../utils/helper/Toasts";
import GBT241522018 from "./FormCMA/GBT241522018";
import GBT151072013 from "./FormCMA/GBT151072013";
import ADSZ0142022 from "./FormCMA/ADSZ0142022";
import ExportPDFApi from "../../../../../../../../../api/ExportPDF/ExportPDF";
import QBT43312021 from "./FormCMA/QBT43312021";
import ADSZ0812023 from "./FormCMA/ADSZ0812023";

type Props = {
  registerTestData: IRegisterTest;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  openHistory: boolean;
  setOpenHistory: (open: boolean) => void;
  setGetMethodDataCMA: (data: ICMATestResult) => void;
  openModalShowAttachmentCMA: boolean;
  setOpenModalShowAttachmentCMA: (open: boolean) => void;
};

const CMA = ({
  registerTestData,
  openModal,
  setOpenModal,
  openHistory,
  setOpenHistory,
  setGetMethodDataCMA,
  openModalShowAttachmentCMA,
  setOpenModalShowAttachmentCMA,
}: Props) => {
  const { user } = useAppSelector((state: RootState) => state.authState);
  const [blockEdit, setBlockEdit] = useState(false);
  const [statusEdit, setStatusEdit] = useState(false);
  const [height, setHeight] = useState(window.innerHeight);

  const [getRegisterTestCMAData, setGetRegisterTestCMAData] = useState<
    IRegisterTestCMA | any
  >({});
  const [getTestResultCMAData, setGetTestResultCMAData] = useState<
    ICMATestResult[]
  >([]);
  const [getHighLightCMAData, setGetHighLightCMAData] = useState<any>([]);

  const [] = useState();
  const getTestResultCMA = async () => {
    try {
      const response = await RegisterTestApi.getTestResultCMA(registerTestData);

      if (response.data.status === 200) {
        setGetRegisterTestCMAData(response.data.data.registerTest);

        if (response.data.data.registerTest.Confirm_Team_Leader !== null) {
          setBlockEdit(true);
        } else {
          setBlockEdit(false);
        }
        const transformedData = response.data.data.testMethodData.reduce(
          (acc: any, item: any) => {
            const { Code, ID_Code, Number, Method_Name, Name_Code, Note } =
              item;

            const childData = {
              Code: Code,
              ID_Code: ID_Code,
              Number: Number,
              Method_Name: Method_Name,
              Lab_No: response.data.data.registerTest.Lab_No,
              Number_Report: item.Number_Report,
              ID_Test: item.ID_Test,
              Foot: item.Foot,
              Standard_Requirement: item.Standard_Requirement,
              Extra_10_Requirement: item.Extra_10_Requirement,
              Extra_20_Requirement: item.Extra_20_Requirement,
              Result: item.Result ? item.Result : "",
              Standard_Requirement_Result: item.Standard_Requirement_Result,
              Extra_10_Requirement_Result: item.Extra_10_Requirement_Result,
              Extra_20_Requirement_Result: item.Extra_20_Requirement_Result,
              Comment: item.Comment ? item.Comment : "",
              Evaluation: item.Evaluation ? item.Evaluation : "",
            };

            const existingForm = acc.find(
              (form: any) => form.Code === Code && form.ID_Code === ID_Code
            );
            if (existingForm) {
              existingForm.Test_Result_Child.push(childData);
            } else {
              acc.push({
                Code,
                ID_Code,
                Number,
                Method_Name,
                Name_Code,
                Note,
                Lab_No: response.data.data.registerTest.Lab_No,
                Test_Result_Child: [childData],
              });
            }
            return acc;
          },
          []
        );

        setGetTestResultCMAData(transformedData);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const checkHighLightCMARetest = async () => {
    if (registerTestData.Lab_No.includes("RT")) {
      const response = await RegisterTestApi.checkHighLightCMARetest(
        registerTestData
      );
      if (response.data.status === 200) {
        setGetHighLightCMAData(response.data.data);
      }
    }
  };

  useEffect(() => {
    getTestResultCMA();
    checkHighLightCMARetest();
  }, [openModal]);

  let idForm = null;
  switch (getRegisterTestCMAData.Code) {
    case "HG/T 4905-2016":
      idForm = (
        <HGT49052016
          statusEdit={statusEdit}
          getTestResultCMAData={getTestResultCMAData}
          setGetTestResultCMAData={setGetTestResultCMAData}
          openModalShowAttachmentCMA={openModalShowAttachmentCMA}
          setOpenModalShowAttachmentCMA={setOpenModalShowAttachmentCMA}
          setGetMethodDataCMA={setGetMethodDataCMA}
          getHighLightCMAData={getHighLightCMAData}
        />
      );
      break;
    case "GB/T 24152-2018":
      idForm = (
        <GBT241522018
          statusEdit={statusEdit}
          getTestResultCMAData={getTestResultCMAData}
          setGetTestResultCMAData={setGetTestResultCMAData}
          openModalShowAttachmentCMA={openModalShowAttachmentCMA}
          setOpenModalShowAttachmentCMA={setOpenModalShowAttachmentCMA}
          setGetMethodDataCMA={setGetMethodDataCMA}
          getHighLightCMAData={getHighLightCMAData}
        />
      );
      break;
    case "GB/T 15107-2013":
      idForm = (
        <GBT151072013
          statusEdit={statusEdit}
          getTestResultCMAData={getTestResultCMAData}
          setGetTestResultCMAData={setGetTestResultCMAData}
          openModalShowAttachmentCMA={openModalShowAttachmentCMA}
          setOpenModalShowAttachmentCMA={setOpenModalShowAttachmentCMA}
          setGetMethodDataCMA={setGetMethodDataCMA}
          getHighLightCMAData={getHighLightCMAData}
        />
      );
      break;
    case "ADSZ 014-2022":
      idForm = (
        <ADSZ0142022
          statusEdit={statusEdit}
          getTestResultCMAData={getTestResultCMAData}
          setGetTestResultCMAData={setGetTestResultCMAData}
          openModalShowAttachmentCMA={openModalShowAttachmentCMA}
          setOpenModalShowAttachmentCMA={setOpenModalShowAttachmentCMA}
          setGetMethodDataCMA={setGetMethodDataCMA}
          getHighLightCMAData={getHighLightCMAData}
        />
      );
      break;
    case "QB/T 4331-2021":
      idForm = (
        <QBT43312021
          statusEdit={statusEdit}
          getTestResultCMAData={getTestResultCMAData}
          setGetTestResultCMAData={setGetTestResultCMAData}
          openModalShowAttachmentCMA={openModalShowAttachmentCMA}
          setOpenModalShowAttachmentCMA={setOpenModalShowAttachmentCMA}
          setGetMethodDataCMA={setGetMethodDataCMA}
          getHighLightCMAData={getHighLightCMAData}
        />
      );
      break;
    case "ADSZ 081-2023":
      idForm = (
        <ADSZ0812023
          statusEdit={statusEdit}
          getTestResultCMAData={getTestResultCMAData}
          setGetTestResultCMAData={setGetTestResultCMAData}
          openModalShowAttachmentCMA={openModalShowAttachmentCMA}
          setOpenModalShowAttachmentCMA={setOpenModalShowAttachmentCMA}
          setGetMethodDataCMA={setGetMethodDataCMA}
          getHighLightCMAData={getHighLightCMAData}
        />
      );
      break;
    default:
      idForm = "";
  }

  const onSave = async () => {
    try {
      const testResultData = {
        ...getRegisterTestCMAData,
        Method_List: getTestResultCMAData,
      };
      const response = await RegisterTestApi.addTestResultCMA(testResultData);

      if (response.data.status === 200) {
        Toast.fire({
          icon: "success",
          title: response.data.message,
        });
        setStatusEdit(false);
        getTestResultCMA();
      } else {
        Toast.fire({
          icon: "error",
          title: response.data.message,
        });
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const confirmLab = async (permission: string) => {
    try {
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          text: "You want to confirm!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, confirm it!",
          cancelButtonText: "No, cancel",
          reverseButtons: true,
        })
        .then(async (result) => {
          if (result.isConfirmed) {
            const response = await RegisterTestApi.confirmTestResultCMA({
              ...getRegisterTestCMAData,
              Permission: permission,
            });

            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Confirm",
                text: response.data.message,
                icon: "success",
              });
              setStatusEdit(false);
              getTestResultCMA();
              await ExportPDFApi.confirmDownloadPDFCMA({
                ...registerTestData,
                Permission: permission,
              });
            } else {
              swalWithBootstrapButtons.fire({
                title: "Error",
                text: response.data.message,
                icon: "error",
              });
            }
          }
        });
    } catch (error: any) {
      console.log(error);
    }
  };

  const onUnconfirm = async () => {
    try {
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          text: "You want to Unconfirm!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, Unconfirm it!",
          cancelButtonText: "No, cancel",
          reverseButtons: true,
        })
        .then(async (result) => {
          if (result.isConfirmed) {
            const response = await RegisterTestApi.unConfirmTestResultCMA({
              ...getRegisterTestCMAData,
            });
            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Confirm",
                text: response.data.message,
                icon: "success",
              });
              setStatusEdit(false);
              getTestResultCMA();
            } else {
              swalWithBootstrapButtons.fire({
                title: "Error",
                text: response.data.message,
                icon: "error",
              });
            }
          }
        });
    } catch (error: any) {
      console.log(error);
    }
  };

  const onExportPDF = async () => {
    try {
      const response = await ExportPDFApi.exportPDFCMATestResult(
        registerTestData
      );

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `LYV-CMA-${getRegisterTestCMAData.Article}-${getRegisterTestCMAData.Lab_No}-${getRegisterTestCMAData.Final_Status}`
      );

      document.body.appendChild(link);
      link.click();

      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error exporting PDF:", error);
    }
  };

  const onUpdateInvalid = () => {
    const updateGetTestResultCMAData = getTestResultCMAData.map((item) => ({
      ...item,
      Test_Result_Child: item.Test_Result_Child.map(
        (child: ICMATestResultChild) => ({
          ...child,
          Result: child.Result ? child.Result : "INVALID",
        })
      ),
    }));

    setGetTestResultCMAData(updateGetTestResultCMAData);
  };

  //Height
  const updateDimensions = () => {
    setHeight(window.innerHeight);
  };

  useEffect(() => {
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);
  //Height

  return (
    <>
      <div>
        <div className="flex flex-row md:flex-col gap-2 items-center justify-between">
          <h3 className="text-xl font-bold text-[#505050]">CMA TEST REPORT</h3>
          <h3 className="text-xl font-bold text-[#505050]">LYV</h3>
        </div>
        <div>
          <h5 className="text-[14px] font-bold text-[#505050]">
            I. SAMPLE INFORMATION
          </h5>
          <FormCMA
            statusEdit={statusEdit}
            getRegisterTestCMAData={getRegisterTestCMAData}
            setGetRegisterTestCMAData={setGetRegisterTestCMAData}
          />
        </div>
        <div className="overflow-auto" style={{ height: `${height - 570}px` }}>
          <h5 className="text-[14px] font-bold text-[#505050] mt-2">
            II. TEST RESULTS
          </h5>
          {idForm}
        </div>
      </div>
      <div className="flex justify-evenly mt-5">
        {getRegisterTestCMAData.Confirm_Lab_Manager && (
          <div className="text-center">
            <div className="font-bold text-[#505050]">Confirm Lab Manager</div>
            <div>{getRegisterTestCMAData.Confirm_Lab_Manager}</div>
          </div>
        )}

        {getRegisterTestCMAData.Confirm_Lab_Leader && (
          <div className="text-center">
            <div className="font-bold text-[#505050]">Confirm Lab Leader</div>
            <div>{getRegisterTestCMAData.Confirm_Lab_Leader}</div>
          </div>
        )}

        {getRegisterTestCMAData.Confirm_Team_Leader ? (
          <div className="text-center">
            <div className="font-bold text-[#505050]">Confirm Team Leader</div>
            <div>{getRegisterTestCMAData.Confirm_Team_Leader}</div>
          </div>
        ) : (
          <>
            {(user.permission === import.meta.env.VITE_SUPERVISOR ||
              user.department === import.meta.env.VITE_IT ||
              [
                "29409",
                "20770",
                "30716",
                "34303",
                "33275",
                "32071",
                "34292",
                "34760",
              ].includes(user.userid)) &&
              user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
                <Button
                  label={"Confirm Team Leader"}
                  type="button"
                  onClick={() => confirmLab("Team_Leader")}
                  className="text-white bg-gradient-to-r from-[#00b050] via-[#00b050] to-[#00b050] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
                />
              )}
          </>
        )}
      </div>
      <div className="flex gap-2 justify-between items-center rounded-b dark:border-gray-600">
        <div className="flex flex-row gap-2">
          <div>
            <Button
              label="History"
              type="button"
              className="text-white bg-gradient-to-r from-[#00b050] via-[#00b050] to-[#00b050] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
              onClick={() => setOpenHistory(!openHistory)}
            />
          </div>
          {!blockEdit &&
            (user.permission === import.meta.env.VITE_SUPERVISOR ||
              user.department === import.meta.env.VITE_IT ||
              [
                "30716",
                "34303",
                "33275",
                "32071",
                "30491",
                "32070",
                "34504",
                "34632",
                "34379",
                "33643",
                "33809",
                "34463",
              ].includes(user.userid)) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
              <div>
                {!getRegisterTestCMAData.Confirm_Lab_Manager && (
                  <Button
                    label={statusEdit ? "Unmodify" : "Modify"}
                    type="button"
                    className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
                    onClick={() => setStatusEdit((prev) => !prev)}
                  />
                )}
              </div>
            )}

          {getRegisterTestCMAData.Confirm_Lab_Manager && (
            <Button
              label={"Export PDF"}
              type="button"
              className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
              onClick={() => onExportPDF()}
            />
          )}
          {getRegisterTestCMAData.Confirm_Lab_Manager &&
            (user.department === import.meta.env.VITE_IT ||
              ["34413", "29409"].includes(user.userid)) && (
              <Button
                label={"Unconfirm"}
                type="button"
                className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
                onClick={() => onUnconfirm()}
              />
            )}

          {statusEdit &&
            (user.permission === import.meta.env.VITE_SUPERVISOR ||
              user.department === import.meta.env.VITE_IT ||
              ["34303", "30491"].includes(user.userid)) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
              <div>
                <Button
                  label="Invalid"
                  type="button"
                  className="text-white bg-[#717171] hover:bg-[#717171]/90 focus:ring-4 focus:outline-none focus:ring-[#717171]/50  inline-flex items-center dark:focus:ring-gray-500 dark:hover:bg-[#050708]/30 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
                  onClick={() => onUpdateInvalid()}
                />
              </div>
            )}
        </div>
        <div className="flex flex-row gap-2">
          {statusEdit && (
            <Button
              label={"Save"}
              type="button"
              className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
              onClick={onSave}
            />
          )}

          <Button
            label={"Cancel"}
            type="button"
            onClick={() => setOpenModal(false)}
            className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 text-[10px] px-3 py-2.5 text-center me-2 mb-2"
          />
        </div>
      </div>
    </>
  );
};

export default CMA;
