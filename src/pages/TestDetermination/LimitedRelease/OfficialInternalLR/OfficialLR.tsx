import { useState } from "react";
import SearchOffiicial from "./components/SearchOffiicial";
import {
  ILimitedReleaseOfficialLR,
  TABLE_HEAD,
} from "../../../../interface/OfficialLR";
import Table from "./components/Table/Table";
import Reason from "./components/Reason/Reason";
import { useAppSelector } from "../../../../hook/useAppSelector";
import { RootState } from "../../../../store";
import LabSubValidation from "./components/LabSubValidation/LabSubValidation";
import Attachment from "./components/Attachment/Attachment";
import TicketID from "./components/TicketID/TicketID";
import LabSupConfirm from "./components/LabSupConfirm/LabSupConfirm";
import DocumentCheck from "./components/DocumentCheck/DocumentCheck";
import View from "./components/View/View";
import useContextMenuLeft from "../../../../hook/useContextMenuLeft";
import Comment from "./components/Comment/Comment";
import ShowAttachment from "./components/Attachment/ShowAttachment";
import SendMail from "./components/SendMail/SendMail";

interface Props {
  tabName: string;
}

const OfficialLR = ({ tabName }: Props) => {
  const [limitedReleaseOfficialLR, setLimitedReleaseOfficialLR] = useState<
    ILimitedReleaseOfficialLR | any
  >();
  const [getChooseRow, setGetChooseRow] = useState<
    ILimitedReleaseOfficialLR | any
  >({});
  const [page, setPage] = useState({ pages: 1, pageSize: 50, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [getNameColumn, setGetNameColumn] = useState("");
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD[1].state,
    sortOrder: "desc",
  });

  const {
    contextMenuRef,
    clicked,
    setClicked,
    points,
    setPoints,
    name,
    setName,
  } = useContextMenuLeft();
  const [isLoading, setIsLoading] = useState(false);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const { user } = useAppSelector((state: RootState) => state.authState);

  return (
    <div>
      <SearchOffiicial
        page={page}
        setLimitedReleaseOfficialLR={setLimitedReleaseOfficialLR as any}
        setPage={setPage as any}
        tabName={tabName}
        currentPage={currentPage}
        activeSort={activeSort}
        refreshKey={refreshKey}
        setIsLoading={setIsLoading}
      />
      <Table
        header={TABLE_HEAD}
        data={limitedReleaseOfficialLR}
        page={page}
        setPage={setPage as any}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        getChooseRow={setGetChooseRow}
        activeSort={activeSort}
        openModal={openModal}
        setOpenModal={setOpenModal}
        setActiveSort={setActiveSort}
        isLoading={isLoading}
        setGetNameColumn={setGetNameColumn}
        setRefreshKey={setRefreshKey}
        setClicked={setClicked}
        setPoints={setPoints}
        setName={setName}
      />

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <SendMail
            dataOfficicalLR={getChooseRow as ILimitedReleaseOfficialLR}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
            tabName={tabName}
          />
        )}

      {(user.department === import.meta.env.VITE_FD ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <TicketID
            dataOfficicalLR={getChooseRow as ILimitedReleaseOfficialLR}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
            tabName={tabName}
          />
        )}

      {(user.department === import.meta.env.VITE_FD ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <Attachment
            dataOfficicalLR={getChooseRow as ILimitedReleaseOfficialLR}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
            tabName={tabName}
          />
        )}

      {/* {(user.department === import.meta.env.VITE_FD ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && ( */}
      <ShowAttachment
        dataOfficicalLR={getChooseRow as ILimitedReleaseOfficialLR}
        getNameColumn={getNameColumn}
        setRefreshKey={setRefreshKey}
        setGetNameColumn={setGetNameColumn}
        tabName={tabName}
      />
      {/* )} */}

      {(user.department === import.meta.env.VITE_FD ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <Reason
            dataOfficicalLR={getChooseRow as ILimitedReleaseOfficialLR}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
            tabName={tabName}
          />
        )}

      {(user.department === import.meta.env.VITE_FD ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <Comment
            dataOfficicalLR={getChooseRow as ILimitedReleaseOfficialLR}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
            tabName={tabName}
          />
        )}

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <DocumentCheck
            dataOfficicalLR={getChooseRow as ILimitedReleaseOfficialLR}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
            tabName={tabName}
          />
        )}

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <LabSubValidation
            dataOfficicalLR={getChooseRow as ILimitedReleaseOfficialLR}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
            tabName={tabName}
          />
        )}

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <LabSupConfirm
            dataOfficicalLR={getChooseRow as ILimitedReleaseOfficialLR}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
            tabName={tabName}
          />
        )}

      <View
        dataOfficicalLR={getChooseRow as ILimitedReleaseOfficialLR}
        contextMenuRef={contextMenuRef}
        name={name}
        clicked={clicked}
        points={points}
        tabName={tabName}
      />

      {/* {openModal && (
        <FormDetail
          data={getChooseRow as ILimitedReleaseOfficialLR}
          openModal={openModal}
          setOpenModal={setOpenModal}
          tabName={tabName}
        />
      )} */}
    </div>
  );
};

export default OfficialLR;
