import { useState } from "react";
import {
  ILimitedReleaseInternalLR,
  TABLE_HEAD,
} from "../../../../interface/InternalLR";
import { useAppSelector } from "../../../../hook/useAppSelector";
import { RootState } from "../../../../store";
import Attachment from "./components/Attachment/Attachment";
import LabSubValidation from "./components/LabSubValidation/LabSubValidation";
import Reason from "./components/Reason/Reason";
import SearchInternal from "./components/SearchInternal";
import Table from "./components/TableInternal/Table";
import DocumentCheck from "./components/DocumentCheck/DocumentCheck";
import LabSupConfirm from "./components/LabSupConfirm/LabSupConfirm";
import useContextMenuLeft from "../../../../hook/useContextMenuLeft";
import View from "./components/View/View";
import { ILimitedReleaseOfficialLR } from "../../../../interface/OfficialLR";
import Comment from "./components/Comment/Comment";
import ShowAttachment from "./components/Attachment/ShowAttachment";

interface Props {
  tabName: string;
}

const InternalLR = ({ tabName }: Props) => {
  const [limitedReleaseInternalLR, setLimitedReleaseInternalLR] = useState<
    ILimitedReleaseInternalLR | any
  >();
  const [getChooseRow, setGetChooseRow] = useState<
    ILimitedReleaseInternalLR | any
  >({});

  const [page, setPage] = useState({ pages: 1, pageSize: 50, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [getNameColumn, setGetNameColumn] = useState("");
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD[2].state,
    sortOrder: "desc",
  });
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAppSelector((state: RootState) => state.authState);
  const {
    contextMenuRef,
    clicked,
    setClicked,
    points,
    setPoints,
    name,
    setName,
  } = useContextMenuLeft();

  return (
    <div>
      <SearchInternal
        page={page}
        setLimitedReleaseInternalLR={setLimitedReleaseInternalLR as any}
        setPage={setPage as any}
        tabName={tabName}
        currentPage={currentPage}
        activeSort={activeSort}
        refreshKey={refreshKey}
        setIsLoading={setIsLoading}
      />
      <Table
        header={TABLE_HEAD}
        data={limitedReleaseInternalLR}
        page={page}
        setPage={setPage as any}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        getChooseRow={setGetChooseRow}
        activeSort={activeSort}
        setActiveSort={setActiveSort}
        isLoading={isLoading}
        setGetNameColumn={setGetNameColumn}
        setRefreshKey={setRefreshKey}
        setClicked={setClicked}
        setPoints={setPoints}
        setName={setName}
      />

      {(user.department === import.meta.env.VITE_FD ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <Attachment
            dataOfficicalLR={getChooseRow as ILimitedReleaseInternalLR}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
            tabName={tabName}
          />
        )}

      {(user.department === import.meta.env.VITE_FD ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <ShowAttachment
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
          <Reason
            dataOfficicalLR={getChooseRow as ILimitedReleaseInternalLR}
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
          <LabSubValidation
            dataOfficicalLR={getChooseRow as ILimitedReleaseInternalLR}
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
            dataOfficicalLR={getChooseRow as ILimitedReleaseInternalLR}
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
            dataOfficicalLR={getChooseRow as ILimitedReleaseInternalLR}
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
          data={getChooseRow as ILimitedReleaseInternalLR}
          openModal={openModal}
          setOpenModal={setOpenModal}
          tabName={tabName}
        />
      )} */}
    </div>
  );
};

export default InternalLR;
