import { useState } from "react";

import SearchFactoryDisclaimer from "./components/SearchFactoryDisclaimer";
import Table from "./components/Table/Table";
import { ILimitedReleaseFactoryDisclaimer, TABLE_HEAD } from "../../../../interface/FactoryDisclaimer";
import { useAppSelector } from "../../../../hook/useAppSelector";
import { RootState } from "../../../../store";
import FDNo from "./components/FDNo/FDNo";
import ApprovedDate from "./components/ApprovedDate/ApprovedDate";
import Attachment from "./components/Attachment/Attachment";

const FactoryDisclaimer = () => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [limitedReleaseFactoryDisclaimer, setLimitedReleaseFactoryDisclaimer] = useState<
    ILimitedReleaseFactoryDisclaimer[] | any
  >([]);
  const [getChooseRow, setGetChooseRow] = useState<
    ILimitedReleaseFactoryDisclaimer | any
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
      <SearchFactoryDisclaimer
        setLimitedReleaseFactoryDisclaimer={setLimitedReleaseFactoryDisclaimer as any}
        page={page}
        setPage={setPage as any}
        activeSort={activeSort}
        refreshKey={refreshKey}
        setRefreshKey={setRefreshKey}
        setIsLoading={setIsLoading}
      />
      <Table
        header={TABLE_HEAD}
        data={limitedReleaseFactoryDisclaimer}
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

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <FDNo
            dataFactoryDisclaimer={getChooseRow as ILimitedReleaseFactoryDisclaimer}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
          />
        )}

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <ApprovedDate
            dataFactoryDisclaimer={getChooseRow as ILimitedReleaseFactoryDisclaimer}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
          />
        )}

      {(user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
        user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
          <Attachment
            dataFactoryDisclaimer={getChooseRow as ILimitedReleaseFactoryDisclaimer}
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
          />
        )}
    </div>
  );
};

export default FactoryDisclaimer;
