import { useState } from "react";
import {
  ILimitedReleaseCMARiskyList,
  TABLE_HEAD,
} from "../../../../interface/CMARiskyList";
import SearchCMARiskyList from "./components/SearchCMARiskyList";
import Table from "./components/Table/Table";
import { useAppSelector } from "../../../../hook/useAppSelector";
import { RootState } from "../../../../store";
import Reason from "./components/Reason/Reason";
import LinkDataATP from "./components/LinkDataATP/LinkDataATP";
import FDMail from "./components/FDMail/FDMail";
import LOMail from "./components/LOMail/LOMail";
import Attachment from "./components/Attachment/Attachment";

const CMARiskyList = () => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [limitedReleaseCMARiskyList, setLimitedReleaseCMARiskyList] = useState<
    ILimitedReleaseCMARiskyList[] | any
  >([]);
  const [getChooseRow, setGetChooseRow] = useState<
    ILimitedReleaseCMARiskyList | any
  >({});

  const [page, setPage] = useState<number>(1);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD[2].state,
    sortOrder: "desc",
  });
  const [getNameColumn, setGetNameColumn] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [openModal, setOpenModal] = useState<boolean>(false);
  return (
    <div>
      <SearchCMARiskyList
        setLimitedReleaseCMARiskyList={setLimitedReleaseCMARiskyList as any}
        page={page}
        setPage={setPage as any}
        activeSort={activeSort}
        refreshKey={refreshKey}
        setRefreshKey={setRefreshKey}
        setIsLoading={setIsLoading}
      />
      <Table
        header={TABLE_HEAD}
        data={limitedReleaseCMARiskyList}
        page={page}
        setPage={setPage as any}
        activeSort={activeSort}
        openModal={openModal}
        setOpenModal={setOpenModal}
        setActiveSort={setActiveSort}
        isLoading={isLoading}
        setRefreshKey={setRefreshKey}
        setGetNameColumn={setGetNameColumn}
        getChooseRow={setGetChooseRow}
      />

      {(user.department === import.meta.env.VITE_FD ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <Reason
            dataCMARiskyList={getChooseRow as ILimitedReleaseCMARiskyList}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
          />
        )}

      {(user.department === import.meta.env.VITE_FD ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <LinkDataATP
            dataCMARiskyList={getChooseRow as ILimitedReleaseCMARiskyList}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
          />
        )}

      {(user.department === import.meta.env.VITE_FD ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <FDMail
            dataCMARiskyList={getChooseRow as ILimitedReleaseCMARiskyList}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
          />
        )}

      {(user.department === import.meta.env.VITE_FD ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <LOMail
            dataCMARiskyList={getChooseRow as ILimitedReleaseCMARiskyList}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
          />
        )}

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <Attachment
            dataCMARiskyList={getChooseRow as ILimitedReleaseCMARiskyList}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
          />
        )}

    </div>
  );
};

export default CMARiskyList;
