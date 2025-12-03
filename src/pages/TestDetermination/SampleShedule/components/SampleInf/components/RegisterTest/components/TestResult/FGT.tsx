import { useEffect, useState } from "react";
import Button from "../../../../../../../../../components/common/Button";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
import {
  IRegisterTestFGT,
  IFGTTestResult,
  extraFile,
  fieldResult,
  fieldTestResult,
  evaluation,
  getTestResultTestingFGT,
  requirementPHPFW0701AHCC,
  checkEvaluation,
} from "../../../../../../../../../interface/FGTTestResult";
import {
  swalWithBootstrapButtons,
  Toast,
} from "../../../../../../../../../utils/helper/Toasts";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import ExportPDFApi from "../../../../../../../../../api/ExportPDF/ExportPDF";
import { useAppSelector } from "../../../../../../../../../hook/useAppSelector";
import { RootState } from "../../../../../../../../../store";
import { FaFileArrowUp } from "react-icons/fa6";
import SelectedMultiple from "../../../../../../../../../components/common/SelectedMultiple";

type Props = {
  registerTestData: IRegisterTest;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  openHistory: boolean;
  setOpenHistory: (open: boolean) => void;
  openModalShowAttachment: boolean;
  setOpenModalShowAttachment: (open: boolean) => void;
  setGetMethodData: (data: IFGTTestResult) => void;
};

const FGT = ({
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

  const [getRegisterTestFGTData, setGetRegisterTestFGTData] = useState<
    IRegisterTestFGT | any
  >({});
  const [getTestResultFGTData, setGetTestResultFGTData] = useState<
    IFGTTestResult[]
  >([]);
  const [getHighLightFGTData, setGetHighLightFGTData] = useState<any>([]);

  const getTestResultFGT = async () => {
    try {
      const response = await RegisterTestApi.getTestResultFGT(registerTestData);
      if (response.data.status === 200) {
        const transferTestResultFGTData = await Promise.all(
          response.data.data.testMethodData.map(
            async (item: IFGTTestResult) => {
              const showTesting = await getTestResultTestingFGT({
                ID_Test_Method: item.ID_Test_Method.trim(),
                Product_Level:
                  response.data.data.registerTest.Product_Level?.toUpperCase() ||
                  "",
                Construction_Type:
                  registerTestData.Construction_Type?.toUpperCase() || "",
                Size: response.data.data.registerTest.Size,
                Category:
                  response.data.data.registerTest.Category?.toUpperCase() || "",
                Division: registerTestData.Division?.toUpperCase() || "",
              });

              let requirement = requirementPHPFW0701AHCC;
              if (item.ID_Test_Method === "PHP-FW0701-AHCC") {
                const requirementResponses =
                  await RegisterTestApi.getTestResultTestingRequirementFGT({
                    ID_Register_Test: registerTestData.ID_Register_Test,
                    ID_Test_Method: item.ID_Test_Method,
                    Lab_No: registerTestData.Lab_No,
                  });

                if (requirementResponses.data.status === 200) {
                  requirement = requirementResponses.data.data.map(
                    (requireItem: any) => ({
                      label: requireItem.Requirement,
                      value: requireItem.Requirement,
                    })
                  );
                }
              }
              return {
                Code: item.Code,
                ID_Test_Method: item.ID_Test_Method,
                Test_Method_Name: item.Test_Method_Name,
                // Testing: item.Testing ? item.Testing : showTesting[0]["name"],
                Testing: showTesting[0]["name"],
                Requirement: requirement,
                showTesting: showTesting,
                FieldTesting: item.ID_Test_Method,
                Field: fieldResult(item.ID_Test_Method.trim()),
                Result: item.Result === null ? "" : item.Result,
                Test_Status: item.Test_Status === null ? "" : item.Test_Status,
                File: extraFile(item.Code),
                Evaluation: item.Evaluation ? item.Evaluation : "",
                Comment: item.Comment,
              };
            }
          )
        );
        setGetRegisterTestFGTData({
          ...response.data.data.registerTest,
          Construction_Type: registerTestData.Construction_Type,
          Division: registerTestData.Division,
        });
        setGetTestResultFGTData(transferTestResultFGTData);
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

  const showAttachmentFile = (item: IFGTTestResult) => {
    setGetMethodData(item);
    setOpenModalShowAttachment(true);
  };

  const checkHighLightFGTRetest = async () => {
    if (registerTestData.Lab_No.includes("RT")) {
      const response = await RegisterTestApi.checkHighLightFGTRetest(
        registerTestData
      );
      if (response.data.status === 200) {
        setGetHighLightFGTData(response.data.data);
      }
    }
  };

  useEffect(() => {
    setStatusEdit(false);
    getTestResultFGT();
    checkHighLightFGTRetest();
  }, [openModal]);

  //Height
  const updateDimensions = () => {
    setHeight(window.innerHeight);
  };

  useEffect(() => {
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);
  //Height

  const onChangeInput = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: IFGTTestResult,
    Product_Level: string,
    Construction_Type: string,
    Size: string,
    Category: string,
    Division: string
  ) => {
    const newValue = e.target.value.toUpperCase();
    if (
      !["PHP-FW0701-AHCC", "PHP-FW0704-AGWSLT"].includes(item.ID_Test_Method)
    ) {
      setGetTestResultFGTData((prev: any) =>
        prev.map((testItem: IFGTTestResult) =>
          testItem.ID_Test_Method === item.ID_Test_Method
            ? { ...testItem, Result: newValue }
            : testItem
        )
      );

      const testResult = fieldTestResult(
        newValue,
        item.ID_Test_Method.trim(),
        Product_Level,
        Construction_Type,
        Size,
        Category,
        Division
      );

      if (testResult) {
        setGetTestResultFGTData((prev: any) =>
          prev.map((testItem: IFGTTestResult) =>
            testItem.ID_Test_Method === item.ID_Test_Method
              ? { ...testItem, Test_Status: testResult }
              : testItem
          )
        );
      }
    } else {
      setGetTestResultFGTData((prev: any) =>
        prev.map((testItem: IFGTTestResult) =>
          testItem.ID_Test_Method === item.ID_Test_Method
            ? { ...testItem, Result: newValue }
            : testItem
        )
      );
    }
  };

  const onChangeSelect = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: IFGTTestResult
  ) => {
    const newValue = e.target.value;
    if (
      ["PHP-FW0701-AHCC", "PHP-FW0704-AGWSLT"].includes(item.ID_Test_Method)
    ) {
      const testResult = newValue;
      setGetTestResultFGTData((prev: any) =>
        prev.map((testItem: IFGTTestResult) =>
          testItem.ID_Test_Method === item.ID_Test_Method
            ? { ...testItem, Test_Status: testResult }
            : testItem
        )
      );
    } else {
      setGetTestResultFGTData((prev: any) =>
        prev.map((testItem: IFGTTestResult) =>
          testItem.ID_Test_Method === item.ID_Test_Method
            ? { ...testItem, Result: newValue }
            : testItem
        )
      );

      const testResult = fieldTestResult(newValue, item.ID_Test_Method.trim());

      if (testResult) {
        setGetTestResultFGTData((prev: any) =>
          prev.map((testItem: IFGTTestResult) =>
            testItem.ID_Test_Method === item.ID_Test_Method
              ? { ...testItem, Test_Status: testResult }
              : testItem
          )
        );
      }
    }
  };

  const onChangeSelectEvaluation = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: IFGTTestResult
  ) => {
    const newValue = e.target.value;

    setGetTestResultFGTData((prev: any) =>
      prev.map((testItem: IFGTTestResult) =>
        testItem.ID_Test_Method === item.ID_Test_Method
          ? { ...testItem, Evaluation: newValue }
          : testItem
      )
    );
  };

  const onChangeTextInput = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    getRegisterTestFGTData: IRegisterTestFGT
  ) => {
    setGetRegisterTestFGTData({
      ...getRegisterTestFGTData,
      Comment: e.target.value,
    });
  };

  // const onChangeTesting = (
  //   e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  //   item: IFGTTestResult
  // ) => {
  //   const newValue = e.target.value;

  //   setGetTestResultFGTData((prev: any) =>
  //     prev.map((testItem: IFGTTestResult) =>
  //       testItem.ID_Test_Method === item.ID_Test_Method
  //         ? { ...testItem, Testing: newValue }
  //         : testItem
  //     )
  //   );
  // };

  const onChangeRequirement = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: IFGTTestResult
  ) => {
    const newValue = e.target.value;

    setGetTestResultFGTData((prev: any) =>
      prev.map((testItem: IFGTTestResult) =>
        testItem.ID_Test_Method === item.ID_Test_Method
          ? { ...testItem, Requirement: newValue }
          : testItem
      )
    );
  };

  const onChangeEvalationComment = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: IFGTTestResult
  ) => {
    const newValue = e.target.value;

    setGetTestResultFGTData((prev: any) =>
      prev.map((testItem: IFGTTestResult) =>
        testItem.ID_Test_Method === item.ID_Test_Method
          ? { ...testItem, Comment: newValue }
          : testItem
      )
    );
  };

  const onSave = async () => {
    try {
      const updatedTestResultFGTData = getTestResultFGTData.map((item) => {
        const methodsToCheck = [
          "PHP-FW0701-AHCM",
          "PHP-FW0701-AHSHR",
          "PHP-FW0701-AHVIC",
          "PHP-FW0708-CPPALL",
          "PHP-FW0713-BTALL",
          "PHP-FW0714",
          "PHP-FW0714-BWALL",
          "PHP-FW0768-NMT",
          "PHP-FW0778-KSSE",
          "PHP-FW0778-KSSMP",
          "PHP-FW0778-KSSP",
        ];

        if (
          methodsToCheck.includes(item.ID_Test_Method) &&
          item.Result === ""
        ) {
          return { ...item, Result: "" };
        }
        return item;
      });

      const testResultData = {
        ...getRegisterTestFGTData,
        Method_List: updatedTestResultFGTData,
      };

      const response = await RegisterTestApi.addTestResultFGT(testResultData);

      if (response.data.status === 200) {
        Toast.fire({
          icon: "success",
          title: response.data.message,
        });
        setStatusEdit(false);
        getTestResultFGT();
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
            const response = await RegisterTestApi.confirmTestResultFGT({
              ...getRegisterTestFGTData,
              Permission: permission,
            });

            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Confirm",
                text: response.data.message,
                icon: "success",
              });
              setStatusEdit(false);
              getTestResultFGT();
              await ExportPDFApi.confirmDownloadPDFFGT({
                ...getRegisterTestFGTData,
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

  const onExportPDF = async () => {
    try {
      const response = await ExportPDFApi.exportPDFFGTTestResult(
        registerTestData
      );

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `LYV-FGT-${getRegisterTestFGTData.Article}-${getRegisterTestFGTData.Lab_No}-${getRegisterTestFGTData.Test_Status}`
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
            const response = await RegisterTestApi.unConfirmTestResultFGT({
              ...getRegisterTestFGTData,
            });
            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Confirm",
                text: response.data.message,
                icon: "success",
              });
              setStatusEdit(false);
              getTestResultFGT();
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

  const onUpdateInvalid = () => {
    const methodsToCheck = new Set([
      "PHP-FW0701-AHCM",
      "PHP-FW0701-AHSHR",
      "PHP-FW0701-AHVIC",
      "PHP-FW0708-CPPALL",
      "PHP-FW0713-BTALL",
      "PHP-FW0714",
      "PHP-FW0714-BWALL",
      "PHP-FW0768-NMT",
      "PHP-FW0778-KSSE",
      "PHP-FW0778-KSSMP",
      "PHP-FW0778-KSSP",
    ]);
    console.log(getTestResultFGTData)
    const updatedData = getTestResultFGTData.map((item) => {
      const isMatched = methodsToCheck.has(item.ID_Test_Method);
      const isResultEmpty = item.Result === "";
      return {
        ...item,
        Result: isMatched && isResultEmpty ? "Invalid" : item.Result || "INVALID",
      };
    });

    setGetTestResultFGTData(updatedData);
  };

  return (
    <div>
      <div className="flex flex-row md:flex-col gap-2 items-center">
        <div>
          <img
            src={`${import.meta.env.VITE_URLS
              }file-url/get-image-by-article?article=${registerTestData.Article}`}
            alt="Test"
            className="w-[300px] block m-auto object-cover"
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <h3 className="text-xl font-bold text-center text-[#505050]">
            FGT REPORT
          </h3>
          <div className="grid grid-cols-[55%_45%] gap-2 mt-3">
            <div>
              <div>
                <span className="text-black font-bold white">
                  Product name:{" "}
                </span>
                {getRegisterTestFGTData.Product_Name}
              </div>
              <div>
                <span className="text-black font-bold">Article: </span>
                {getRegisterTestFGTData.Article}
              </div>
              <div>
                <span className="text-black font-bold">Category: </span>
                {getRegisterTestFGTData.Category}
              </div>
              <div>
                <span className="text-black font-bold">Stage: </span>
                {getRegisterTestFGTData.Stage}
              </div>
              <div>
                <span className="text-black font-bold">Product Level:</span>
                {getRegisterTestFGTData.Product_Level}
              </div>
              <div>
                <span className="text-black font-bold">Lab test number: </span>
                {getRegisterTestFGTData.Lab_No}
              </div>
              <div>
                <span className="text-black font-bold">Test status: </span>
                {getRegisterTestFGTData.Test_Status}
              </div>
              <div>
                <span className="text-black font-bold">Comment:</span>
              </div>
            </div>
            <div>
              <div>
                <span className="text-black font-bold">Factory: </span>
                LYV
              </div>
              <div>
                <span className="text-black font-bold">Season: </span>
                {getRegisterTestFGTData.Season}
              </div>
              <div>
                <span className="text-black font-bold">Received Date: </span>
                {getRegisterTestFGTData.Lab_Receive_Date}
              </div>
              <div>
                <span className="text-black font-bold">
                  Report Finished Date:{" "}
                </span>
                {getRegisterTestFGTData.Report_Finished_Date}
              </div>
              <div>
                <span className="text-black font-bold">Tester: </span>
                {getRegisterTestFGTData.Created_User}
              </div>
              <div>
                <span className="text-black font-bold">Lab-Sign 1: </span>
                {getRegisterTestFGTData.Date_Lab_Sign1}
              </div>
              <div>
                <span className="text-black font-bold">Lab-Sign 2: </span>
                {getRegisterTestFGTData.Date_Lab_Sign2}
              </div>
            </div>
          </div>
          <div>
            <textarea
              name="Comment"
              className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 font-normal"
              value={
                getRegisterTestFGTData.Comment === null
                  ? ""
                  : getRegisterTestFGTData.Comment
              }
              rows={2}
              onChange={(e: any) =>
                onChangeTextInput(e, getRegisterTestFGTData)
              }
              readOnly={statusEdit ? false : true}
            />
          </div>
        </div>
      </div>
      <div className="overflow-auto" style={{ height: `${height - 450}px` }}>
        <table className="w-full text-left table-auto mt-3 px-4">
          <thead className="bg-white !text-[#76838f] z-10">
            <tr>
              <td className="w-[10%] text-center font-bold text-[13px] p-3 text-black">
                Code
              </td>
              <td className="w-3/12 text-center font-bold text-[13px] p-3 text-black">
                Test Method
              </td>
              <td className="w-3/12 text-center font-bold text-[13px] p-3 text-black">
                Testing
              </td>
              <td className="w-2/12 text-center font-bold text-[13px] p-3 text-black">
                Result
              </td>
              <td className="w-1/12 text-center font-bold text-[13px] p-3 text-black">
                Test Status
              </td>
              <td className="w-3/12 text-center font-bold text-[13px] p-3 text-black">
                Comment
              </td>
            </tr>
          </thead>
          <tbody>
            {getTestResultFGTData.map((item: IFGTTestResult, index: number) => {
              const itemFail = getHighLightFGTData.find((x: any) => {
                const mappedName =
                  x.Method_Name === "FGT-30A"
                    ? "PHP-FW0730-WTSLI"
                    : x.Method_Name === "FGT-30B"
                      ? "PHP-FW0730-WTSLA"
                      : x.Method_Name;

                return ["FGT-30A", "FGT-30B"].includes(x.Method_Name)
                  ? mappedName === item.ID_Test_Method
                  : x.Method_Name === item.Code;
              });

              return (
                <>
                  <tr
                    className={`${itemFail && registerTestData.Lab_No.includes("RT")
                      ? "bg-[#e1e9ff]"
                      : ""
                      }`}
                    key={index}
                  >
                    <td className="align-top">{item.Code}</td>
                    <td className="align-top">
                      {item.ID_Test_Method} <br />
                      {item.Test_Method_Name}
                    </td>
                    <td className="align-top">
                      <div>
                        {item.Testing
                          ? item.Testing
                          : item.showTesting[0]["name"]}
                      </div>
                      {item.ID_Test_Method === "PHP-FW0701-AHCC" && (
                        <div>
                          <SelectedMultiple
                            name="Requirement"
                            options={requirementPHPFW0701AHCC}
                            onChange={(e: any) => onChangeRequirement(e, item)}
                            value={item.Requirement}
                            disabled={!statusEdit}
                          />
                        </div>
                      )}
                    </td>
                    <td className="align-top">
                      <div className="flex flex-row items-center gap-1">
                        {item.Field.field === "input" && (
                          <input
                            className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                            name="Result"
                            type={item.Field.type}
                            value={item.Result}
                            onChange={(e: any) =>
                              onChangeInput(
                                e,
                                item,
                                getRegisterTestFGTData.Product_Level,
                                getRegisterTestFGTData.Construction_Type,
                                getRegisterTestFGTData.Size,
                                getRegisterTestFGTData.Category,
                                getRegisterTestFGTData.Division
                              )
                            }
                            readOnly={statusEdit ? false : true}
                          />
                        )}

                        {item.Field.field === "select" && (
                          <select
                            className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                            name="Result"
                            value={item.Result}
                            onChange={(e: any) => onChangeSelect(e, item)}
                            disabled={!statusEdit}
                          >
                            <option value=""></option>
                            <option value="N/A">N/A</option>
                            <option value="Pass">Pass</option>
                            <option value="Fail">Fail</option>
                            <option value="Invalid">Invalid</option>
                          </select>
                        )}

                        {item.File && (
                          <div
                            className="cursor-pointer"
                            onClick={() => showAttachmentFile(item)}
                          >
                            <FaFileArrowUp size={23} />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="align-top">
                      <div className="flex flex-row items-center gap-1">
                        {["PHP-FW0701-AHCC", "PHP-FW0704-AGWSLT"].includes(
                          item.ID_Test_Method
                        ) ? (
                          <select
                            className={`${item.Test_Status === "Pass"
                              ? "text-green-600"
                              : "text-red-600"
                              } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                            name="Result"
                            value={item.Test_Status}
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
                          </select>
                        ) : (
                          <input
                            className={`${item.Test_Status === "Pass"
                              ? "text-green-600"
                              : "text-red-600"
                              } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                            name="Result"
                            type="text"
                            readOnly
                            value={item.Test_Status}
                          />
                        )}
                      </div>
                    </td>
                    <td className="align-top">
                      <div className="flex flex-col gap-2">
                        <select
                          className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                          name="Evaluation"
                          value={item.Evaluation}
                          onChange={(e: any) =>
                            onChangeSelectEvaluation(e, item)
                          }
                          disabled={!statusEdit}
                        >
                          {evaluation(item.ID_Test_Method.trim())?.map(
                            (item, index) => (
                              <option key={index} value={item.value}>
                                {item.value}
                              </option>
                            )
                          )}
                        </select>

                        {/* {checkEvaluation(item.Evaluation) && (
                        <>
                          <textarea
                            className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 font-normal"
                            name="Comment"
                            value={item.Comment}
                            onChange={(e: any) =>
                              onChangeEvalationComment(e, item)
                            }
                            readOnly={statusEdit ? false : true}
                          />
                        </>
                      )} */}
                      </div>
                    </td>
                  </tr>
                  {checkEvaluation(item.Evaluation) && (
                    <tr>
                      <td colSpan={3}></td>
                      <td colSpan={3}>
                        <textarea
                          className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                          name="Comment"
                          value={item.Comment}
                          onChange={(e: any) =>
                            onChangeEvalationComment(e, item)
                          }
                          readOnly={!statusEdit}
                        />
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex justify-around mt-5">
        {getRegisterTestFGTData.Confirm_Lab_Manager && (
          <div className="text-center">
            <div className="font-bold text-[#505050]">Confirm Lab Manager</div>
            <div>{getRegisterTestFGTData.Confirm_Lab_Manager}</div>
          </div>
        )}

        {getRegisterTestFGTData.Confirm_Lab_Leader && (
          <div className="text-center">
            <div className="font-bold text-[#505050]">Confirm Lab Leader</div>
            <div>{getRegisterTestFGTData.Confirm_Lab_Leader}</div>
          </div>
        )}

        {getRegisterTestFGTData.Confirm_Team_Leader ? (
          <div className="text-center">
            <div className="font-bold text-[#505050]">Confirm Team Leader</div>
            <div>{getRegisterTestFGTData.Confirm_Team_Leader}</div>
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
              ].includes(user.userid) && user.userid !== "20770") &&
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
      <div className="flex gap-2 justify-between items-center pt-4 px-4 md:p-5 rounded-b dark:border-gray-600">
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
              ].includes(user.userid) && user.userid !== "20770") &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
              <div>
                {!getRegisterTestFGTData.Confirm_Team_Leader && (
                  <Button
                    label={statusEdit ? "Unmodify" : "Modify"}
                    type="button"
                    className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
                    onClick={() => setStatusEdit((prev) => !prev)}
                  />
                )}
              </div>
            )}

          {getRegisterTestFGTData.Confirm_Team_Leader && (
            <Button
              label={"Export PDF"}
              type="button"
              className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
              onClick={() => onExportPDF()}
            />
          )}

          {getRegisterTestFGTData.Confirm_Team_Leader &&
            (user.permission === import.meta.env.VITE_SUPERVISOR ||
              user.department === import.meta.env.VITE_IT ||
              ["29409"].includes(user.userid) && user.userid !== "20770") && (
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
    </div>
  );
};

export default FGT;
