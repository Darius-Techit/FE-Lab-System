import { useEffect, useState } from "react";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import ShowTestResult from "./ShowTestResult";

type Props = {
  registerTestData: IRegisterTest;
  setRefreshKey: (item: any) => void;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
};

const TestResult = ({
  registerTestData,
  setRefreshKey,
  getNameColumn,
  setGetNameColumn,
}: Props) => {
  const [openModalTestResult, setOpenModalTestResult] =
    useState<boolean>(false);

  const showLabReport = async () => {
    if (Object.entries(registerTestData).length !== 0) {
      setOpenModalTestResult(!openModalTestResult);
    }
  };

  useEffect(() => {
    if (getNameColumn === "Test_Result") {
      showLabReport();
    }
  }, [getNameColumn, registerTestData]);

  useEffect(() => {
    if (!openModalTestResult) {
      setGetNameColumn("");
    }
  }, [openModalTestResult]);

  return (
    <div>
      <ShowTestResult
        titleHeader={registerTestData.Form_Type}
        registerTestData={registerTestData}
        openModal={openModalTestResult}
        setOpenModal={setOpenModalTestResult}
        setRefreshKey={setRefreshKey}
        setGetNameColumn={setGetNameColumn}
      />
    </div>
  );
};

export default TestResult;
