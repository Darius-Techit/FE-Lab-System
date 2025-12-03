import { RootState } from "../../store";
import { useEffect, useState } from "react";
import { useAppSelector } from "../../hook/useAppSelector";

import Card from "../../components/common/Card";
import Typography from "../../components/common/Typography";
import FootwearStandardSearch from "../../components/TestInformation/FootwearStandard/FootwearStandardSearch";
import FootwearStandardTable from "../../components/TestInformation/FootwearStandard/FootwearStandardTable";
import {
  FOOTWEAR_STANDARD_TABLE,
  FOOTWEAR_STANDARD_ACTIVE_SORT,
} from "../../utils/contanst/FootwearStandard";
import { IFootwearStandard } from "../../utils/interface/FootwearStandard";

import FootwearStandardAttachment from "../../components/TestInformation/FootwearStandard/FootwearStandardAttachment";
import FootwearStandardUpdatedContents from "../../components/TestInformation/FootwearStandard/FootwearStandardUpdatedContents";
import FootwearStandardForm from "../../components/TestInformation/FootwearStandard/FootwearStandardForm";
import FootwearStandardSentEmail from "../../components/TestInformation/FootwearStandard/FootwearStandardSentEmail";

const FootwearStandard = () => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [footwearStandardList, setFootwearStandardList] = useState<
    IFootwearStandard[]
  >([]);
  const [
    getChooseRowFootwearStandardList,
    setGetChooseRowFootwearStandardList,
  ] = useState<IFootwearStandard | any>({});
  const [activeSortFootwearStandardList, setActiveSortFootwearStandardList] =
    useState(FOOTWEAR_STANDARD_ACTIVE_SORT);
  const [isLoadingFootwearStandardList, setIsLoadingFootwearStandardList] =
    useState<boolean>(false);
  const [pageFootwearStandardList, setPageFootwearStandardList] =
    useState<number>(1);
  const [clickColumnFootwearStandardList, setClickColumnFootwearStandardList] =
    useState<string>("");
  const [
    modalAttachmentFootwearStandardList,
    setModalAttachmentFootwearStandardList,
  ] = useState<boolean>(false);
  const [modalUpdateContent, setModalUpdateContent] = useState<boolean>(false);
  const [refreshKeyFootwearStandardList, setRefreshKeyFootwearStandardList] =
    useState<number>(0);
  const [
    checkFunctionFootwearStandardList,
    setCheckFunctionFootwearStandardList,
  ] = useState<string | null>(null);
  const [modalFootwearStandList, setModalFootwearStandList] =
    useState<boolean>(false);
  const [modalMailFootwearStandardList, setModalMailFootwearStandardList] =
    useState<boolean>(false);

  // ACTION
  useEffect(() => {
    if (
      getChooseRowFootwearStandardList &&
      Object.keys(getChooseRowFootwearStandardList).length !== 0
    ) {
      switch (clickColumnFootwearStandardList) {
        case "Document_ID":
          onClickDocumentID(getChooseRowFootwearStandardList);
          break;
        case "Updated_Contents":
          if (
            (user.department === import.meta.env.VITE_LAB ||
              user.department === import.meta.env.VITE_IT) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true")
          )
            onClickUpdateContent(getChooseRowFootwearStandardList);
          break;
        case "Mail":
          if (
            (user.department === import.meta.env.VITE_LAB ||
              user.department === import.meta.env.VITE_IT) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true")
          ) {
            onClickSentMail(getChooseRowFootwearStandardList);
          }
          break;
        default:
          break;
      }
    }
  }, [getChooseRowFootwearStandardList, clickColumnFootwearStandardList]);

  const onClickDocumentID = (
    getChooseRowFootwearStandardList: IFootwearStandard
  ) => {
    if (
      getChooseRowFootwearStandardList &&
      Object.keys(getChooseRowFootwearStandardList).length !== 0
    ) {
      setModalAttachmentFootwearStandardList(
        !modalAttachmentFootwearStandardList
      );
    }
  };

  const onClickUpdateContent = (
    getChooseRowFootwearStandardList: IFootwearStandard
  ) => {
    if (
      getChooseRowFootwearStandardList &&
      Object.keys(getChooseRowFootwearStandardList).length !== 0
    ) {
      setModalUpdateContent(!modalUpdateContent);
    }
  };

  const onClickSentMail = (
    getChooseRowFootwearStandardList: IFootwearStandard
  ) => {
    if (
      getChooseRowFootwearStandardList &&
      Object.keys(getChooseRowFootwearStandardList).length !== 0
    ) {
      setModalMailFootwearStandardList(!modalMailFootwearStandardList);
    }
  };
  // ACTION

  return (
    <Card>
      <Typography
        name={"Footwear Standard"}
        className={
          "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
        }
      />

      <FootwearStandardSearch
        page={pageFootwearStandardList}
        setPage={setPageFootwearStandardList}
        setIsLoading={setIsLoadingFootwearStandardList}
        activeSort={activeSortFootwearStandardList}
        setFootwearStandardList={setFootwearStandardList}
        refreshKey={refreshKeyFootwearStandardList}
        setRefreshKey={setRefreshKeyFootwearStandardList}
        setCheckFunction={setCheckFunctionFootwearStandardList}
        setModal={setModalFootwearStandList}
        footwearStandardDataSingle={getChooseRowFootwearStandardList}
      />

      <FootwearStandardTable
        header={FOOTWEAR_STANDARD_TABLE}
        activeSort={activeSortFootwearStandardList}
        setActiveSort={setActiveSortFootwearStandardList}
        setGetChooseRow={setGetChooseRowFootwearStandardList}
        isLoading={isLoadingFootwearStandardList}
        page={pageFootwearStandardList}
        setPage={setPageFootwearStandardList as any}
        data={footwearStandardList}
        setClickColumn={setClickColumnFootwearStandardList}
      />

      <FootwearStandardForm
        modal={modalFootwearStandList}
        setModal={setModalFootwearStandList}
        checkFunction={checkFunctionFootwearStandardList}
        data={getChooseRowFootwearStandardList}
        setRefreshKey={setRefreshKeyFootwearStandardList}
      />

      {modalAttachmentFootwearStandardList && (
        <FootwearStandardAttachment
          modal={modalAttachmentFootwearStandardList}
          setModal={setModalAttachmentFootwearStandardList}
          data={getChooseRowFootwearStandardList}
        />
      )}

      {modalUpdateContent && (
        <FootwearStandardUpdatedContents
          modal={modalUpdateContent}
          setModal={setModalUpdateContent}
          data={getChooseRowFootwearStandardList}
          setRefreshKey={setRefreshKeyFootwearStandardList}
        />
      )}

      {modalMailFootwearStandardList && (
        <FootwearStandardSentEmail
          modal={modalMailFootwearStandardList}
          setModal={setModalMailFootwearStandardList}
          data={getChooseRowFootwearStandardList}
        />
      )}
    </Card>
  );
};

export default FootwearStandard;
