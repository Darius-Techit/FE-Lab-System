import React, { useEffect, useState } from "react";

import { ICMA } from "../../../../utils/interface/NationalMetrologyAccrediationCMA";
import {
  NATIONAL_METROLOGY_ACCREDIATION_CMA_ACTIVE_SORT,
  NATIONAL_METROLOGY_ACCREDIATION_CMA_TABLE,
} from "../../../../utils/contanst/NationalMetrologyAccrediationCMA";

import CMASearch from "./CMASearch";
import CMAForm from "./CMAForm";
import CMATable from "./CMATable";
import CMAAttachment from "./CMAAttachment";

import { RootState } from "../../../../store";
import { useAppSelector } from "../../../../hook/useAppSelector";
import CMASentMail from "./CMASentMail";

const CMA = () => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [cmaList, setCMAList] = useState<ICMA[]>([]);
  const [getChooseRowCMAList, setGetChooseRowCMAList] = useState<ICMA | any>(
    {}
  );
  const [pageCMAList, setPageCMAList] = useState<number>(1);
  const [activeSortCMAList, setActiveSortCMAList] = useState(
    NATIONAL_METROLOGY_ACCREDIATION_CMA_ACTIVE_SORT
  );
  const [isLoadingCMAList, setIsLoadingCMAList] = useState<boolean>(false);
  const [clickColumnCMAList, setClickColumnCMAList] = useState<string>("");
  const [refreshKeyCMAList, setRefreshKeyCMAList] = useState<number>(0);
  const [checkFunctionCMAList, setCheckFunctionCMAList] = useState<
    string | null
  >(null);
  const [modalCMAList, setModalCMAList] = useState<boolean>(false);
  const [modalAttachmentCMAList, setModalAttachmentCMAList] =
    useState<boolean>(false);
  const [modalMailCMAList, setModalMailCMAList] = useState<boolean>(false);

  // ACTION
  useEffect(() => {
    if (getChooseRowCMAList && Object.keys(getChooseRowCMAList).length !== 0) {
      switch (clickColumnCMAList) {
        case "CMA_Code":
          onClickCMACode(getChooseRowCMAList);
          break;
        case "Mail":
          if (
            (user.department === import.meta.env.VITE_LAB ||
              user.department === import.meta.env.VITE_IT) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true")
          ) {
            onClickSentMail(getChooseRowCMAList);
          }
          break;
        default:
          break;
      }
    }
  }, [getChooseRowCMAList, clickColumnCMAList]);

  const onClickCMACode = (getChooseRowCMAList: ICMA) => {
    if (getChooseRowCMAList && Object.keys(getChooseRowCMAList).length !== 0) {
      setModalAttachmentCMAList(!modalAttachmentCMAList);
    }
  };

  const onClickSentMail = (getChooseRowCMAList: ICMA) => {
    if (getChooseRowCMAList && Object.keys(getChooseRowCMAList).length !== 0) {
      setModalMailCMAList(!modalMailCMAList);
    }
  };
  // ACTION

  return (
    <React.Fragment>
      <CMASearch
        page={pageCMAList}
        setPage={setPageCMAList}
        setIsLoading={setIsLoadingCMAList}
        activeSort={activeSortCMAList}
        setCMAList={setCMAList}
        refreshKey={refreshKeyCMAList}
        setRefreshKey={setRefreshKeyCMAList}
        setCheckFunction={setCheckFunctionCMAList}
        setModal={setModalCMAList}
        cmaDataSingle={getChooseRowCMAList}
      />

      <CMATable
        header={NATIONAL_METROLOGY_ACCREDIATION_CMA_TABLE}
        activeSort={activeSortCMAList}
        setActiveSort={setActiveSortCMAList}
        setGetChooseRow={setGetChooseRowCMAList}
        isLoading={isLoadingCMAList}
        page={pageCMAList}
        setPage={setPageCMAList as any}
        data={cmaList}
        setClickColumn={setClickColumnCMAList}
        refreshKey={refreshKeyCMAList}
      />

      <CMAForm
        modal={modalCMAList}
        setModal={setModalCMAList}
        checkFunction={checkFunctionCMAList}
        data={getChooseRowCMAList}
        setRefreshKey={setRefreshKeyCMAList}
      />

      {modalAttachmentCMAList && (
        <CMAAttachment
          modal={modalAttachmentCMAList}
          setModal={setModalAttachmentCMAList}
          data={getChooseRowCMAList}
        />
      )}

      {modalMailCMAList && (
        <CMASentMail
          modal={modalMailCMAList}
          setModal={setModalMailCMAList}
          data={getChooseRowCMAList}
        />
      )}
    </React.Fragment>
  );
};

export default CMA;
