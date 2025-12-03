import React, { useEffect, useState } from "react";

import BISSearch from "./BISSearch";
import BISForm from "./BISForm";
import BISTable from "./BISTable";

import { IBIS } from "../../../../utils/interface/NationalMetrologyAccrediationBIS";
import {
  NATIONAL_METROLOGY_ACCREDIATION_BIS_TABLE,
  NATIONAL_METROLOGY_ACCREDIATION_BIS_ACTIVE_SORT,
} from "../../../../utils/contanst/NationalMetrologyAccrediationBIS";
import BISAttachment from "./BISAttachment";

import { RootState } from "../../../../store";
import { useAppSelector } from "../../../../hook/useAppSelector";
import BISSentMail from "./BISSentMail";

const BIS = () => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [bisList, setBISList] = useState<IBIS[]>([]);
  const [getChooseRowBISList, setGetChooseRowBISList] = useState<IBIS | any>(
    {}
  );
  const [pageBISList, setPageBISList] = useState<number>(1);
  const [activeSortBISList, setActiveSortBISList] = useState(
    NATIONAL_METROLOGY_ACCREDIATION_BIS_ACTIVE_SORT
  );
  const [isLoadingBISList, setIsLoadingBISList] = useState<boolean>(false);
  const [clickColumnBISList, setClickColumnBISList] = useState<string>("");
  const [refreshKeyBISList, setRefreshKeyBISList] = useState<number>(0);
  const [checkFunctionBISList, setCheckFunctionBISList] = useState<
    string | null
  >(null);
  const [modalBISList, setModalBISList] = useState<boolean>(false);
  const [modalAttachmentBISList, setModalAttachmentBISList] =
    useState<boolean>(false);
  const [modalMailBISList, setModalMailBISList] = useState<boolean>(false);

  // ACTION
  useEffect(() => {
    if (getChooseRowBISList && Object.keys(getChooseRowBISList).length !== 0) {
      switch (clickColumnBISList) {
        case "IS_Code":
          onClickISCode(getChooseRowBISList);
          break;
        case "Mail":
          if (
            (user.department === import.meta.env.VITE_LAB ||
              user.department === import.meta.env.VITE_IT) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true")
          ) {
            onClickSentMail(getChooseRowBISList);
          }
          break;
        default:
          break;
      }
    }
  }, [getChooseRowBISList, clickColumnBISList]);

  const onClickISCode = (getChooseRowBISList: IBIS) => {
    if (getChooseRowBISList && Object.keys(getChooseRowBISList).length !== 0) {
      setModalAttachmentBISList(!modalAttachmentBISList);
    }
  };

  const onClickSentMail = (getChooseRowBISList: IBIS) => {
    if (getChooseRowBISList && Object.keys(getChooseRowBISList).length !== 0) {
      setModalMailBISList(!modalMailBISList);
    }
  };
  // ACTION

  return (
    <React.Fragment>
      <BISSearch
        page={pageBISList}
        setPage={setPageBISList}
        setIsLoading={setIsLoadingBISList}
        activeSort={activeSortBISList}
        setBISList={setBISList}
        refreshKey={refreshKeyBISList}
        setRefreshKey={setRefreshKeyBISList}
        setCheckFunction={setCheckFunctionBISList}
        setModal={setModalBISList}
        bisDataSingle={getChooseRowBISList}
      />

      <BISTable
        header={NATIONAL_METROLOGY_ACCREDIATION_BIS_TABLE}
        activeSort={activeSortBISList}
        setActiveSort={setActiveSortBISList}
        setGetChooseRow={setGetChooseRowBISList}
        isLoading={isLoadingBISList}
        page={pageBISList}
        setPage={setPageBISList as any}
        data={bisList}
        setClickColumn={setClickColumnBISList}
        refreshKey={refreshKeyBISList}
      />

      <BISForm
        modal={modalBISList}
        setModal={setModalBISList}
        checkFunction={checkFunctionBISList}
        data={getChooseRowBISList}
        setRefreshKey={setRefreshKeyBISList}
      />

      {modalAttachmentBISList && (
        <BISAttachment
          modal={modalAttachmentBISList}
          setModal={setModalAttachmentBISList}
          data={getChooseRowBISList}
        />
      )}

      {modalMailBISList && (
        <BISSentMail
          modal={modalMailBISList}
          setModal={setModalMailBISList}
          data={getChooseRowBISList}
        />
      )}
    </React.Fragment>
  );
};

export default BIS;
