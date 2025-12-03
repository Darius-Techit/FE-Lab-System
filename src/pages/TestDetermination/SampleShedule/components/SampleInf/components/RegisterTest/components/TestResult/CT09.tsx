import Input from "../../../../../../../../../components/common/Input";

import Select from "../../../../../../../../../components/common/Select";
import {
  Additional_Treatment,
  checkTestResultDataCT09,
  Forefoot_Construction,
  ICT09TestResult,
  IRegisterTestCT09,
  Main_Upper_Material,
} from "../../../../../../../../../interface/CT09TestResult";
import { useEffect, useState } from "react";
import Button from "../../../../../../../../../components/common/Button";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
import { useAppSelector } from "../../../../../../../../../hook/useAppSelector";
import { RootState } from "../../../../../../../../../store";
import {
  swalWithBootstrapButtons,
  Toast,
} from "../../../../../../../../../utils/helper/Toasts";
import SelectedMultipleCT09 from "../../../../../../../../../components/common/SelectedMultipleCT09";
import { FaFileArrowUp } from "react-icons/fa6";
import ExportPDFApi from "../../../../../../../../../api/ExportPDF/ExportPDF";

type Props = {
  registerTestData: IRegisterTest;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  openHistory: boolean;
  setOpenHistory: (open: boolean) => void;
  openModalShowAttachment: boolean;
  setOpenModalShowAttachment: (open: boolean) => void;
  setGetMethodData: (data: ICT09TestResult) => void;
};

const CT09 = ({
  registerTestData,
  openModal,
  setOpenModal,
  openHistory,
  setOpenHistory,
  setOpenModalShowAttachment,
  setGetMethodData,
}: Props) => {
  const { user } = useAppSelector((state: RootState) => state.authState);
  const [blockEdit, setBlockEdit] = useState(false);
  const [statusEdit, setStatusEdit] = useState(false);
  const [height, setHeight] = useState(window.innerHeight);

  const [getRegisterTestCT09Data, setGetRegisterTestCT09Data] = useState<
    IRegisterTestCT09 | any
  >({});
  const [getTestResultCT09Data, setGetTestResultCT09Data] = useState<
    ICT09TestResult[]
  >([]);
  const [getHighLightCT09Data, setGetHighLightCT09Data] = useState<any>([]);

  const getTestResultCT09 = async () => {
    try {
      const response = await RegisterTestApi.getTestResultCT09(
        registerTestData
      );

      if (response.data.status === 200) {
        const transform_Additional_Treatment = response.data.data.registerTest
          .Additional_Treatment
          ? response.data.data.registerTest.Additional_Treatment.split(",")
            .map((item: any) => item.trim())
            .filter((item: any) => item)
            .map((item: any) => ({ label: item, value: item }))
          : [];

        setGetRegisterTestCT09Data({
          ...response.data.data.registerTest,
          Additional_Treatment: transform_Additional_Treatment,
        });

        if (response.data.data.testMethodData.length > 0) {
          const transferTestResultCT09Data = await Promise.all(
            response.data.data.testMethodData.map(
              async (item: ICT09TestResult) => {
                return {
                  ID_Code: item.ID_Code,
                  Name_Code: item.Name_Code,
                  Minimum_Required_Test: item.Minimum_Required_Test,
                  Requirements: item.Requirements,
                  Result: item.Result === null ? "" : item.Result,
                  Weak_Points: item.Weak_Points === null ? "" : item.Weak_Points,
                };
              }
            )
          );
          setGetTestResultCT09Data(transferTestResultCT09Data);
        } else {
          const dataRegisterTest = response.data.data.registerTest;
          const testResultData = checkTestResultDataCT09(
            dataRegisterTest.Product_Level,
            dataRegisterTest.Main_Upper_Material,
            dataRegisterTest.Forefoot_Construction,
            transform_Additional_Treatment
          );

          if (testResultData) {
            setGetTestResultCT09Data(
              testResultData.map((item) => ({
                ...item,
                Result: "",
                Weak_Points: "",
              }))
            );
          }
        }

        if (response.data.data.registerTest.Confirm_Lab_Manager !== null) {
          setBlockEdit(true);
        } else {
          setBlockEdit(false);
        }
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  //Height
  const updateDimensions = () => {
    setHeight(window.innerHeight);
  };

  useEffect(() => {
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const onChangeComment = async (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setGetRegisterTestCT09Data({
      ...getRegisterTestCT09Data,
      Comment: e.target.value,
    });
  };

  const onChangeInput = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: ICT09TestResult
  ) => {
    const newValue = e.target.value;
    setGetTestResultCT09Data((prev: any) =>
      prev.map((testItem: ICT09TestResult) =>
        testItem.Minimum_Required_Test === item.Minimum_Required_Test
          ? { ...testItem, Result: newValue }
          : testItem
      )
    );
  };

  const onChangeSelect = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: ICT09TestResult
  ) => {
    const newValue = e.target.value;
    setGetTestResultCT09Data((prev: any) =>
      prev.map((testItem: ICT09TestResult) =>
        testItem.Minimum_Required_Test === item.Minimum_Required_Test
          ? { ...testItem, Weak_Points: newValue }
          : testItem
      )
    );
  };

  const onSave = async () => {
    try {
      const testResultData = {
        ...getRegisterTestCT09Data,
        Method_List: getTestResultCT09Data.map((item: any) => ({
          ...item,
          Result: !item.Result || item.Result === "" ? "" : item.Result,
          Weak_Points:
            !item.Weak_Points || item.Weak_Points === ""
              ? ""
              : item.Weak_Points,
        })),
      };

      const response = await RegisterTestApi.addTestResultCT09(testResultData);

      if (response.data.status === 200) {
        Toast.fire({
          icon: "success",
          title: response.data.message,
        });
        setStatusEdit(false);
        getTestResultCT09();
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
            const response = await RegisterTestApi.confirmTestResultCT09({
              ...getRegisterTestCT09Data,
              Permission: permission,
            });

            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Confirm",
                text: response.data.message,
                icon: "success",
              });
              setStatusEdit(false);
              getTestResultCT09();
              await ExportPDFApi.confirmDownloadPDFCT09({
                ...getRegisterTestCT09Data,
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
            const response = await RegisterTestApi.unConfirmTestResultCT09({
              ...getRegisterTestCT09Data,
            });
            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Confirm",
                text: response.data.message,
                icon: "success",
              });
              setStatusEdit(false);
              getTestResultCT09();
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
      const response = await ExportPDFApi.exportPDFCT09TestResult(
        registerTestData
      );
      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `LYV-CT09-${getRegisterTestCT09Data.Article}-${getRegisterTestCT09Data.Lab_No}-${getRegisterTestCT09Data.Test_Status}`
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

  const showAttachmentFile = () => {
    setGetMethodData(getRegisterTestCT09Data);
    setOpenModalShowAttachment(true);
  };

  const checkHighLightCT09Retest = async () => {
    if (registerTestData.Lab_No.includes("RT")) {
      const response = await RegisterTestApi.checkHighLightCT09Retest(
        registerTestData
      );
      if (response.data.status === 200) {
        setGetHighLightCT09Data(response.data.data);
      }
    }
  };

  useEffect(() => {
    setStatusEdit(false);
    checkHighLightCT09Retest();
    getTestResultCT09();
  }, [openModal]);

  return (
    <>
      <div style={{ height: `${height - 170}px` }}>
        <h3 className="text-xl font-bold text-left text-[#505050] py-2">
          CT-09 UPPER COMPONENT TEST REPORT
        </h3>
        <div className="flex justify-between items-center text-[16px] p-1 font-bold text-left text-black bg-[#e7e7e7]">
          <span>
            I. Sample Infomation
          </span>
          <span>
            LYV
          </span>
        </div>
        <div className="grid grid-cols-[45%_55%] gap-4 mt-3">
          <div className="self-start space-y-1">
            <div className="flex items-center gap-2">
              <Input
                label="Model Name"
                type="text"
                name="Model_Name"
                value={getRegisterTestCT09Data.Model_Name}
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <Input
                label="Stage"
                type="text"
                name="Stage"
                value={getRegisterTestCT09Data.Stage}
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <Input
                label="Article Name"
                type="text"
                name="Article_Name"
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                value={getRegisterTestCT09Data.Article}
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <Input
                label="Season"
                type="text"
                name="Season"
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                value={getRegisterTestCT09Data.Season}
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <Input
                label="Lab Receive Date"
                type="text"
                name="Lab_Receive_Date"
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                value={getRegisterTestCT09Data.Lab_Receive_Date}
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <Input
                label="Report Finished Date"
                type="text"
                name="Report_Finished_Date"
                value={getRegisterTestCT09Data.Report_Finished_Date || ""}
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <Input
                label="Production Month"
                type="text"
                name="Production_Month"
                value={getRegisterTestCT09Data.Production_Month}
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <Input
                label="Lab-Sign 1"
                type="text"
                name="Tester"
                value={getRegisterTestCT09Data.Date_Lab_Sign1 || ""}
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <Input
                label="Lab-Sign 2"
                type="text"
                name="Tester"
                value={getRegisterTestCT09Data.Date_Lab_Sign2 || ""}
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <Input
                label="Final Result"
                type="text"
                name="Final_Result"
                value={getRegisterTestCT09Data.Test_Status || ""}
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Input
                label="Category"
                type="text"
                name="Category"
                value={"Non-Football/Soccer"}
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <Select
                label={"Main Upper Material"}
                name="Main_Upper_Material"
                options={Main_Upper_Material}
                value={
                  getRegisterTestCT09Data.Main_Upper_Material
                    ? getRegisterTestCT09Data.Main_Upper_Material
                    : ""
                }
                customClassNameSelect="flex-1 !p-[2px] !pl-[5px] !text-[12px] !text-gray-500"
                classNameLabel="text-black !text-[12px] w-28"
                readOnly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <Select
                label={"Forefoot Construction"}
                name="Forefoot_Construction"
                options={Forefoot_Construction}
                value={
                  getRegisterTestCT09Data.Forefoot_Construction
                    ? getRegisterTestCT09Data.Forefoot_Construction
                    : ""
                }

                customClassNameSelect="flex-1 !p-[2px] !pl-[5px] !text-[12px] !text-gray-500"
                classNameLabel="text-black !text-[12px] w-28"
                readOnly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <Input
                label="Intended Use"
                type="text"
                name="Intended_Use"
                value={getRegisterTestCT09Data.Product_Level}
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>

            <div className="flex items-center gap-2">
              <Input
                label="Lab No."
                type="text"
                name="Lab_No"
                value={getRegisterTestCT09Data.Lab_No}
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <Input
                label="Tester"
                type="text"
                name="Tester"
                value={getRegisterTestCT09Data.Tester || ""}
                customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                classNameLabel="text-black !text-[12px] w-28"
                readonly={true}
              />
            </div>
            <div className="flex items-center gap-2">
              <SelectedMultipleCT09
                label={"Additional Treatment"}
                name="Additional_Treatment"
                options={""}
                value={
                  getRegisterTestCT09Data.Additional_Treatment &&
                    getRegisterTestCT09Data.Additional_Treatment.length > 0
                    ? getRegisterTestCT09Data.Additional_Treatment
                    : ""
                }
                checkNoAll={true}
                menuPortalTarget={document.body}
                menuPosition="absolute"
                menuPlacement="auto"
                classNameLabel="text-black !text-[12px] w-28"
                disabled={true}
              />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 !mt-[4px]">
          <label className="text-black !text-[12px] w-28 block whitespace-nowrap font-medium">
            Comment
          </label>
          <textarea
            name="Comment"
            value={getRegisterTestCT09Data.Comment || ""}
            onChange={(e: any) => onChangeComment(e)}
            className="flex-1 !mr-[6px] !text-[12px] !text-gray-500 w-full  bg-gray-50 border border-gray-300  rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 font-normal"
            rows={2}
            readOnly={!statusEdit}
          />
        </div>
        <div className="flex items-center gap-3 mt-4">
          <div className="w-11/12">
            <p className="text-[16px] p-1 font-bold text-left text-black bg-[#e7e7e7]">
              II. CT-09 Tests
            </p>
          </div>
          <div
            className="cursor-pointer"
            onClick={() => showAttachmentFile()}
          >
            <FaFileArrowUp size={30} />
          </div>
        </div>
        <div className="overflow-auto" style={{ height: `${height - 640}px` }}>
          <table className="w-full text-left table-auto">
            <thead className="bg-white !text-[#76838f] z-10">
              <tr>
                <td className="w-1/12 text-center text-black font-bold text-[13px] p-3">
                  Code
                </td>
                <td className="w-3/12 text-center text-black font-bold text-[13px] p-3">
                  Minimum Required Tests
                </td>
                <td className="w-4/12 text-center text-black font-bold text-[13px] p-3">
                  Requirements
                </td>
                <td className="w-2/12 text-center text-black font-bold text-[13px] p-3">
                  Results
                </td>
                <td className="w-2/12 text-center text-black font-bold text-[13px] p-3">
                  Weak Points
                </td>
              </tr>
            </thead>
            <tbody>
              {getTestResultCT09Data.map(
                (item: ICT09TestResult, index: number) => {
                  const itemFail = getHighLightCT09Data.find(
                    (x: any) => x.Method_Name === item.ID_Code
                  );
                  return (
                    <tr
                      className={`${itemFail && registerTestData.Lab_No.includes("RT")
                        ? "bg-[#e1e9ff]"
                        : ""
                        }`}
                      key={index}
                    >
                      <td>{item.Name_Code}</td>
                      <td>{item.Minimum_Required_Test}</td>
                      <td>{item.Requirements}</td>
                      <td>
                        <input
                          className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                          name="Result"
                          type="text"
                          value={item.Result}
                          readOnly={!statusEdit}
                          onChange={(e: any) => onChangeInput(e, item)}
                        />
                      </td>
                      <td>
                        <select
                          className={`${item.Weak_Points === "Pass"
                            ? "text-green-600"
                            : item.Weak_Points === "Fail" ? "text-red-600" : ""
                            } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                          name="Weak_Points"
                          value={item.Weak_Points}
                          onChange={(e: any) => onChangeSelect(e, item)}
                          disabled={!statusEdit}
                        >
                          <option value="" className="text-black"></option>
                          <option value="Pass" className="text-black">
                            Pass
                          </option>
                          <option value="Fail" className="text-black">
                            Fail
                          </option>
                          <option value="N/A" className="text-black">
                            N/A
                          </option>
                        </select>
                      </td>
                    </tr>
                  )
                }
              )}
            </tbody>
          </table>
          {/* <div className="mt-4">
            <p className="text-[16px] p-1 font-bold text-left text-black bg-[#e7e7e7]">
              III.Final result of report
            </p>
          </div> */}
        </div>
      </div>
      <div className="flex justify-around mt-5">
        {getRegisterTestCT09Data.Confirm_Lab_Manager && (
          <div className="text-center">
            <div className="font-bold text-[#505050]">Confirm Lab Manager</div>
            <div>{getRegisterTestCT09Data.Confirm_Lab_Manager}</div>
          </div>
        )}

        {getRegisterTestCT09Data.Confirm_Lab_Leader && (
          <div className="text-center">
            <div className="font-bold text-[#505050]">Confirm Lab Leader</div>
            <div>{getRegisterTestCT09Data.Confirm_Lab_Leader}</div>
          </div>
        )}

        {getRegisterTestCT09Data.Confirm_Team_Leader ? (
          <div className="text-center">
            <div className="font-bold text-[#505050]">Confirm Team Leader</div>
            <div>{getRegisterTestCT09Data.Confirm_Team_Leader}</div>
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
                "20770"
              ].includes(user.userid)) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
              <div>
                {!getRegisterTestCT09Data.Confirm_Lab_Manager && (
                  <Button
                    label={statusEdit ? "Unmodify" : "Modify"}
                    type="button"
                    className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
                    onClick={() => setStatusEdit((prev) => !prev)}
                  />
                )}
              </div>
            )}

          {getRegisterTestCT09Data.Confirm_Lab_Manager && (
            <Button
              label={"Export PDF"}
              type="button"
              className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
              onClick={() => onExportPDF()}
            />
          )}
          {getRegisterTestCT09Data.Confirm_Lab_Manager &&
            (user.department === import.meta.env.VITE_IT ||
              ["32793", "34413", "29409", "20770", "30716"].includes(user.userid)) && (
              <Button
                label={"Unconfirm"}
                type="button"
                className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
                onClick={() => onUnconfirm()}
              />
            )}
        </div>
        <div className="flex flex-row gap-2">
          {statusEdit && getTestResultCT09Data.length > 0 && (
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

export default CT09;
