import { useState, useEffect } from "react";
import Card from "../../components/common/Card";
import Typography from "../../components/common/Typography";
import AlignmentWithCustomerSearch from "../../components/TestInformation/AlignmentWithCustomer/AlignmentWithCustomerSearch";
import AlignmentWithCustomerTable from "../../components/TestInformation/AlignmentWithCustomer/AlignmentWithCustomerTable";
import {
  ALIGNMENT_WITH_CUSTOMER_ACTIVE_SORT,
  ALIGNMENT_WITH_CUSTOMER_TABLE,
} from "../../utils/contanst/AlignmentWithCustomer";
import { IAlignmentWithCustomer } from "../../utils/interface/AlignmentWithCustomer";
import AlignmentWithCustomerForm from "../../components/TestInformation/AlignmentWithCustomer/AlignmentWithCustomerForm";
import AlignmentWithCustomerAttachment from "../../components/TestInformation/AlignmentWithCustomer/AlignmentWithCustomerAttachment";

import { useAppSelector } from "../../hook/useAppSelector";
import { RootState } from "../../store";
import AlignmentWithCustomerSentMail from "../../components/TestInformation/AlignmentWithCustomer/AlignmentWithCustomerSentMail";

const AlignmentWithCustomer = () => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [alignmentWithCustomerList, setAlignmentWithCustomerList] = useState<
    IAlignmentWithCustomer[]
  >([]);
  const [
    getChooseRowAlignmentWithCustomerList,
    setGetChooseRowAlignmentWithCustomerList,
  ] = useState<IAlignmentWithCustomer | any>({});
  const [pageAlignmentWithCustomerList, setPageAlignmentWithCustomerList] =
    useState<number>(1);
  const [
    activeSortAlignmentWithCustomerList,
    setActiveSortAlignmentWithCustomerList,
  ] = useState(ALIGNMENT_WITH_CUSTOMER_ACTIVE_SORT);
  const [
    isLoadingAlignmentWithCustomerList,
    setIsLoadingAlignmentWithCustomerList,
  ] = useState<boolean>(false);
  const [
    clickColumnAlignmentWithCustomerList,
    setClickColumnAlignmentWithCustomerList,
  ] = useState<string>("");
  const [
    refreshKeyAlignmentWithCustomerList,
    setRefreshKeyAlignmentWithCustomerList,
  ] = useState<number>(0);
  const [
    checkFunctionAlignmentWithCustomerList,
    setCheckFunctionAlignmentWithCustomerList,
  ] = useState<string | null>(null);
  const [modalAlignmentWithCustomerList, setModalAlignmentWithCustomerList] =
    useState<boolean>(false);
  const [
    modalAttachmentAlignmentWithCustomerList,
    setModalAttachmentAlignmentWithCustomerList,
  ] = useState<boolean>(false);
  const [
    modalMailAlignmentWithCustomerList,
    setModalMailAlignmentWithCustomerList,
  ] = useState<boolean>(false);

  // ACTION
  useEffect(() => {
    if (
      getChooseRowAlignmentWithCustomerList &&
      Object.keys(getChooseRowAlignmentWithCustomerList).length !== 0
    ) {
      switch (clickColumnAlignmentWithCustomerList) {
        case "No":
          onClickNo(getChooseRowAlignmentWithCustomerList);
          break;
        case "Mail":
          if (
            (user.department === import.meta.env.VITE_LAB ||
              user.department === import.meta.env.VITE_IT) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true")
          ) {
            onClickSentMail(getChooseRowAlignmentWithCustomerList);
          }
          break;
        default:
          break;
      }
    }
  }, [
    getChooseRowAlignmentWithCustomerList,
    clickColumnAlignmentWithCustomerList,
  ]);

  const onClickNo = (
    getChooseRowAlignmentWithCustomerList: IAlignmentWithCustomer
  ) => {
    if (
      getChooseRowAlignmentWithCustomerList &&
      Object.keys(getChooseRowAlignmentWithCustomerList).length !== 0
    ) {
      setModalAttachmentAlignmentWithCustomerList(
        !modalAttachmentAlignmentWithCustomerList
      );
    }
  };

  const onClickSentMail = (
    getChooseRowAlignmentWithCustomerList: IAlignmentWithCustomer
  ) => {
    if (
      getChooseRowAlignmentWithCustomerList &&
      Object.keys(getChooseRowAlignmentWithCustomerList).length !== 0
    ) {
      setModalMailAlignmentWithCustomerList(
        !modalMailAlignmentWithCustomerList
      );
    }
  };
  // ACTION

  return (
    <Card>
      <Typography
        name={"Alignment with Customer"}
        className={
          "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
        }
      />

      <AlignmentWithCustomerSearch
        page={pageAlignmentWithCustomerList}
        setPage={setPageAlignmentWithCustomerList}
        setIsLoading={setIsLoadingAlignmentWithCustomerList}
        activeSort={activeSortAlignmentWithCustomerList}
        setAlignmentWithCustomerList={setAlignmentWithCustomerList}
        refreshKey={refreshKeyAlignmentWithCustomerList}
        setRefreshKey={setRefreshKeyAlignmentWithCustomerList}
        setCheckFunction={setCheckFunctionAlignmentWithCustomerList}
        setModal={setModalAlignmentWithCustomerList}
        alignmentWithCustomerDataSingle={getChooseRowAlignmentWithCustomerList}
      />

      <AlignmentWithCustomerTable
        header={ALIGNMENT_WITH_CUSTOMER_TABLE}
        activeSort={activeSortAlignmentWithCustomerList}
        setActiveSort={setActiveSortAlignmentWithCustomerList}
        setGetChooseRow={setGetChooseRowAlignmentWithCustomerList}
        isLoading={isLoadingAlignmentWithCustomerList}
        page={pageAlignmentWithCustomerList}
        setPage={setPageAlignmentWithCustomerList as any}
        data={alignmentWithCustomerList}
        setClickColumn={setClickColumnAlignmentWithCustomerList}
      />

      <AlignmentWithCustomerForm
        modal={modalAlignmentWithCustomerList}
        setModal={setModalAlignmentWithCustomerList}
        checkFunction={checkFunctionAlignmentWithCustomerList}
        data={getChooseRowAlignmentWithCustomerList}
        setRefreshKey={setRefreshKeyAlignmentWithCustomerList}
      />

      {modalAttachmentAlignmentWithCustomerList && (
        <AlignmentWithCustomerAttachment
          modal={modalAttachmentAlignmentWithCustomerList}
          setModal={setModalAttachmentAlignmentWithCustomerList}
          data={getChooseRowAlignmentWithCustomerList}
        />
      )}

      {modalMailAlignmentWithCustomerList && (
        <AlignmentWithCustomerSentMail
          modal={modalMailAlignmentWithCustomerList}
          setModal={setModalMailAlignmentWithCustomerList}
          data={getChooseRowAlignmentWithCustomerList}
        />
      )}
    </Card>
  );
};

export default AlignmentWithCustomer;
