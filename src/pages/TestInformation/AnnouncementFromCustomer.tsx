import { useEffect, useState } from "react";
import Card from "../../components/common/Card";
import Typography from "../../components/common/Typography";
import AnnouncementFromCustomerSearch from "../../components/TestInformation/AnnouncementFromCustomer/AnnouncementFromCustomerSearch";
import { IAnnouncementFromCustomer } from "../../utils/interface/AnnouncementFromCustomer";
import {
  ANNOUNCEMENT_FROM_CUSTOMER_ACTIVE_SORT,
  ANNOUNCEMENT_FROM_CUSTOMER_TABLE,
} from "../../utils/contanst/AnnouncementFromCustomer";

import AnnouncementFromCustomerTable from "../../components/TestInformation/AnnouncementFromCustomer/AnnouncementFromCustomerTable";
import AnnouncementFromCustomerForm from "../../components/TestInformation/AnnouncementFromCustomer/AnnouncementFromCustomerForm";
import AnnouncementFromCustomerAttachment from "../../components/TestInformation/AnnouncementFromCustomer/AnnouncementFromCustomerAttachment";
import AnnouncementFromCustomerSentMail from "../../components/TestInformation/AnnouncementFromCustomer/AnnouncementFromCustomerSentMail";

import { useAppSelector } from "../../hook/useAppSelector";
import { RootState } from "../../store";

const AnnouncementFromCustomer = () => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [announcementFromCustomerList, setAnnouncementFromCustomerList] =
    useState<IAnnouncementFromCustomer[]>([]);
  const [
    getChooseRowAnnouncementFromCustomerList,
    setGetChooseRowAnnouncementFromCustomerList,
  ] = useState<IAnnouncementFromCustomer | any>({});
  const [
    pageAnnouncementFromCustomerList,
    setPageAnnouncementFromCustomerList,
  ] = useState<number>(1);
  const [
    activeSortAnnouncementFromCustomerList,
    setActiveSortAnnouncementFromCustomerList,
  ] = useState(ANNOUNCEMENT_FROM_CUSTOMER_ACTIVE_SORT);
  const [
    isLoadingAnnouncementFromCustomerList,
    setIsLoadingAnnouncementFromCustomerList,
  ] = useState<boolean>(false);
  const [
    clickColumnAnnouncementFromCustomerList,
    setClickAnnouncementFromCustomerList,
  ] = useState<string>("");
  const [
    refreshKeyAnnouncementFromCustomerList,
    setRefreshKeyAnnouncementFromCustomerList,
  ] = useState<number>(0);
  const [
    modalAnnouncementFromCustomerList,
    setModalAnnouncementFromCustomerList,
  ] = useState<boolean>(false);
  const [
    checkFunctionAnnouncementFromCustomerList,
    setCheckFunctionAnnouncementFromCustomerList,
  ] = useState<string | null>(null);
  const [
    modalAttachmentAnnouncementFromCustomerList,
    setModalAttachmentAnnouncementFromCustomerList,
  ] = useState<boolean>(false);
  const [
    modalMailAnnouncementFromCustomerList,
    setModalMailAnnouncementFromCustomerList,
  ] = useState<boolean>(false);

  // ACTION
  useEffect(() => {
    if (
      getChooseRowAnnouncementFromCustomerList &&
      Object.keys(getChooseRowAnnouncementFromCustomerList).length !== 0
    ) {
      switch (clickColumnAnnouncementFromCustomerList) {
        case "No":
          onClickNo(getChooseRowAnnouncementFromCustomerList);
          break;
        case "Mail":
          if (
            (user.department === import.meta.env.VITE_LAB ||
              user.department === import.meta.env.VITE_IT) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true")
          ) {
            onClickSentMail(getChooseRowAnnouncementFromCustomerList);
          }
          break;
        default:
          break;
      }
    }
  }, [
    getChooseRowAnnouncementFromCustomerList,
    clickColumnAnnouncementFromCustomerList,
  ]);

  const onClickNo = (
    getChooseRowAnnouncementFromCustomerList: IAnnouncementFromCustomer
  ) => {
    if (
      getChooseRowAnnouncementFromCustomerList &&
      Object.keys(getChooseRowAnnouncementFromCustomerList).length !== 0
    ) {
      setModalAttachmentAnnouncementFromCustomerList(
        !modalAttachmentAnnouncementFromCustomerList
      );
    }
  };

  const onClickSentMail = (
    getChooseRowAnnouncementFromCustomerList: IAnnouncementFromCustomer
  ) => {
    if (
      getChooseRowAnnouncementFromCustomerList &&
      Object.keys(getChooseRowAnnouncementFromCustomerList).length !== 0
    ) {
      setModalMailAnnouncementFromCustomerList(
        !modalMailAnnouncementFromCustomerList
      );
    }
  };
  // ACTION

  return (
    <Card>
      <Typography
        name={"Announcement From Customer"}
        className={
          "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
        }
      />

      <AnnouncementFromCustomerSearch
        page={pageAnnouncementFromCustomerList}
        setPage={setPageAnnouncementFromCustomerList}
        setIsLoading={setIsLoadingAnnouncementFromCustomerList}
        activeSort={activeSortAnnouncementFromCustomerList}
        setAnnouncementFromCustomerList={setAnnouncementFromCustomerList}
        refreshKey={refreshKeyAnnouncementFromCustomerList}
        setRefreshKey={setRefreshKeyAnnouncementFromCustomerList}
        setCheckFunction={setCheckFunctionAnnouncementFromCustomerList}
        setModal={setModalAnnouncementFromCustomerList}
        announcementFromCustomerDataSingle={
          getChooseRowAnnouncementFromCustomerList
        }
      />

      <AnnouncementFromCustomerTable
        header={ANNOUNCEMENT_FROM_CUSTOMER_TABLE}
        activeSort={activeSortAnnouncementFromCustomerList}
        setActiveSort={setActiveSortAnnouncementFromCustomerList}
        setGetChooseRow={setGetChooseRowAnnouncementFromCustomerList}
        isLoading={isLoadingAnnouncementFromCustomerList}
        page={pageAnnouncementFromCustomerList}
        setPage={setPageAnnouncementFromCustomerList as any}
        data={announcementFromCustomerList}
        setClickColumn={setClickAnnouncementFromCustomerList}
      />

      <AnnouncementFromCustomerForm
        modal={modalAnnouncementFromCustomerList}
        setModal={setModalAnnouncementFromCustomerList}
        checkFunction={checkFunctionAnnouncementFromCustomerList}
        data={getChooseRowAnnouncementFromCustomerList}
        setRefreshKey={setRefreshKeyAnnouncementFromCustomerList}
      />

      {modalAttachmentAnnouncementFromCustomerList && (
        <AnnouncementFromCustomerAttachment
          modal={modalAttachmentAnnouncementFromCustomerList}
          setModal={setModalAttachmentAnnouncementFromCustomerList}
          data={getChooseRowAnnouncementFromCustomerList}
        />
      )}

      {modalMailAnnouncementFromCustomerList && (
        <AnnouncementFromCustomerSentMail
          modal={modalMailAnnouncementFromCustomerList}
          setModal={setModalMailAnnouncementFromCustomerList}
          data={getChooseRowAnnouncementFromCustomerList}
        />
      )}
    </Card>
  );
};

export default AnnouncementFromCustomer;
