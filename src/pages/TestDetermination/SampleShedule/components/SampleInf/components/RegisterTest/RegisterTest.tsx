import { useState } from "react";
import {
  IRegisterTest,
  TABLE_HEAD,
} from "../../../../../../../interface/RegisterTest";
import useContextMenu from "../../../../../../../hook/useContextMenu";
import Typography from "../../../../../../../components/common/Typography";

import { ISampleInf } from "../../../../../../../interface/SampleShedule";
import { useAppSelector } from "../../../../../../../hook/useAppSelector";
import { RootState } from "../../../../../../../store";

import Form from "./components/Form";
import SearchTest from "./components/SearchTest";
import ConfirmLab from "./components/ConfirmLab/ConfirmLab";
import TestResult from "./components/TestResult/TestResult";
import ShowTestType from "./components/ConfirmLab/ShowTestType";
import FD_Desicion from "./components/FD_Desicion/FD_Desicion";
import FailItem from "./components/FailItem/FailItem";
import ConfirmFD from "./components/ConfirmFD/ConfirmFD";
import CaseStatus from "./components/CaseStatus/CaseStatus";
import TableScroll from "./components/Table/TableScroll";
import HistoryComment from "./components/HistoryComment/HistoryComment";
import ShowAttachment from "./components/ShowAttachment/ShowAttachment";
import LabRemark from "./components/LabRemark/LabRemark";
import ATPDate from "./components/ATPDate/ATPDate";

type Props = {
  data: ISampleInf;
  searchForRegisterTest: any;
  setSearchForRegisterTest: (data: any) => void;
};

const RegisterTest = ({
  data,
  searchForRegisterTest,
  setSearchForRegisterTest,
}: Props) => {
  const { user } = useAppSelector((state: RootState) => state.authState);
  const [registerTest, setRegisterTest] = useState<IRegisterTest[] | any>([]);
  const [getChooseRow, setGetChooseRow] = useState<IRegisterTest | any>({});
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [getNameColumn, setGetNameColumn] = useState("");
  const [checkFunction, setCheckFunction] = useState<string | null>(null);
  const [activeRow, setActiveRow] = useState<null | number | undefined>(null);

  const { clicked, setClicked, points, setPoints, name, setName } =
    useContextMenu();

  const [page, setPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD[0].state,
    sortOrder: "asc",
  });

  return (
    <div className="mt-3">
      <Typography
        name={"Register Test"}
        className={"text-2xl font-bold subpixel-antialiased mb-5"}
      />

      <SearchTest
        sampleInfoData={data}
        registerTestData={getChooseRow}
        refreshKey={refreshKey}
        setRefreshKey={setRefreshKey}
        setRegisterTest={setRegisterTest}
        openModal={openModal}
        setOpenModal={setOpenModal}
        activeSort={activeSort}
        setActiveRow={setActiveRow}
        setGetChooseRow={setGetChooseRow}
        searchForRegisterTest={searchForRegisterTest}
        page={page}
        setPage={setPage as any}
        setIsLoading={setIsLoading}
        setCheckFunction={setCheckFunction}
        setSearchForRegisterTest={setSearchForRegisterTest}
      />

      <div className="!-mt-3">
        <TableScroll
          header={TABLE_HEAD}
          data={registerTest}
          sampleInfoData={data}
          activeSort={activeSort}
          setActiveSort={setActiveSort}
          setGetChooseRow={setGetChooseRow}
          setClicked={setClicked}
          setPoints={setPoints}
          setName={setName}
          setGetNameColumn={setGetNameColumn}
          activeRow={activeRow}
          setActiveRow={setActiveRow}
          isLoading={isLoading}
          page={page}
          setPage={setPage as any}
          setRefreshKey={setRefreshKey}
        />
      </div>

      {/* ConfirmLab IT Lab => Suppervisor, User*/}
      {(user.permission === import.meta.env.VITE_SUPERVISOR ||
        user.department === import.meta.env.VITE_IT ||
        [
          "29409",
          "20770",
          "32071",
          "34155",
          "30491",
          "33643",
          "33809",
        ].includes(user.userid)) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <ConfirmLab
            name={name}
            setName={setName}
            clicked={clicked}
            setClicked={setClicked}
            points={points}
            data={data}
            getChooseRow={getChooseRow}
            setRefreshKey={setRefreshKey}
          />
        )}
      {/* ConfirmLab */}

      {/* ConfirmLab FD => Suppervisor, User*/}
      {user.department === import.meta.env.VITE_FD &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <ConfirmFD
            registerTestData={getChooseRow}
            setRefreshKey={setRefreshKey}
            getNameColumn={getNameColumn}
            setGetNameColumn={setGetNameColumn}
          />
        )}
      {/* ConfirmLab */}

      {/* FailItem => Show All Permission and Department */}
      <FailItem
        registerTestData={getChooseRow}
        getNameColumn={getNameColumn}
        setGetNameColumn={setGetNameColumn}
      />
      {/* FailItem */}

      {/* FD Decision IT FD => Suppervisor, User */}
      {(user.department === import.meta.env.VITE_FD ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <FD_Desicion
            registerTestData={getChooseRow}
            getNameColumn={getNameColumn}
            setGetNameColumn={setGetNameColumn}
            setRefreshKey={setRefreshKey}
          />
        )}
      {/* FD Decision */}

      {/* ShowTestTypeLab */}
      <ShowTestType
        titleHeader={getChooseRow.Form_Type}
        registerTestData={getChooseRow}
        getNameColumn={getNameColumn}
        setGetNameColumn={setGetNameColumn}
        setRefreshKey={setRefreshKey}
      />
      {/* ShowTestTypeLab */}

      {/* TestResult */}
      <TestResult
        registerTestData={getChooseRow}
        setRefreshKey={setRefreshKey}
        getNameColumn={getNameColumn}
        setGetNameColumn={setGetNameColumn}
      />
      {/* TestResult */}

      {/* ATPDate */}
      {(user.permission === import.meta.env.VITE_SUPERVISOR ||
        user.department === import.meta.env.VITE_IT ||
        ["34292", "34760"].includes(user.userid)) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <ATPDate
            registerTestData={getChooseRow}
            getNameColumn={getNameColumn}
            setGetNameColumn={setGetNameColumn}
            setRefreshKey={setRefreshKey}
          />
        )}
      {/* ATPDate */}

      {/* Case Status IT FD => Suppervisor, User */}
      {(user.permission === import.meta.env.VITE_SUPERVISOR ||
        user.department === import.meta.env.VITE_IT ||
        ["29409", "20770"].includes(user.userid)) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <CaseStatus
            registerTestData={getChooseRow}
            getNameColumn={getNameColumn}
            setGetNameColumn={setGetNameColumn}
            setRefreshKey={setRefreshKey}
          />
        )}
      {/* Case Status */}

      {/* Lab Remark Test Status => Testing */}
      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <LabRemark
            registerTestData={getChooseRow}
            getNameColumn={getNameColumn}
            setGetNameColumn={setGetNameColumn}
            setRefreshKey={setRefreshKey}
          />
        )}
      {/* Lab Remark Test Status => Testing */}

      <HistoryComment
        registerTestData={getChooseRow}
        getNameColumn={getNameColumn}
        setGetNameColumn={setGetNameColumn}
      />

      {/* Form Create Register */}
      {openModal && (
        <Form
          data={data}
          setRefreshKey={setRefreshKey}
          openModal={openModal}
          setOpenModal={setOpenModal}
          checkFunction={checkFunction}
          registerTestData={getChooseRow}
        />
      )}
      {/* Form Create Register */}

      {/* Show Attachment */}
      <ShowAttachment
        registerTestData={getChooseRow}
        getNameColumn={getNameColumn}
        setGetNameColumn={setGetNameColumn}
      />
      {/* Show Attachment */}
    </div>
  );
};

export default RegisterTest;
