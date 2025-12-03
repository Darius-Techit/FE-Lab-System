import { useEffect, useState } from "react";
import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";
import ModalHeader from "../../../../../../../../../components/Modal/ModalHeader";
import {
  IRegisterTestArticleList,
  TABLE_HEAD_ARTICLE,
} from "../../../../../../../../../interface/RegisterTest";
import TableScroll from "./components/Table/TableScroll";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
import { useAppSelector } from "../../../../../../../../../hook/useAppSelector";
import { RootState } from "../../../../../../../../../store";
import ConfirmLabArticleList from "./components/ConfirmLabArticleList/ConfirmLabArticleList";

type Props = {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
};

const CFMLabReceiveDate = ({ openModal, setOpenModal }: Props) => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [articleListData, setArticleListData] = useState<any[]>([]);
  const [getChooseRow, setGetChooseRow] = useState<
    IRegisterTestArticleList | any
  >({});
  const [page, setPage] = useState<number>(1);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [getNameColumn, setGetNameColumn] = useState("");

  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD_ARTICLE[0].state,
    sortOrder: "desc",
  });

  const [isLoading, setIsLoading] = useState(false);

  const getRegisterTestArticleList = async () => {
    setIsLoading(false);
    try {
      const response = await RegisterTestApi.getRegisterTestArticleList(
        page,
        activeSort
      );
      if (response.data.status === 200) {
        if (page === 1) {
          setArticleListData(response.data.data);
        } else {
          setArticleListData((prev: any[]) => [...prev, ...response.data.data]);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getRegisterTestArticleList();
  }, [page]);

  useEffect(() => {
    setPage(1);
    getRegisterTestArticleList();
  }, [activeSort, refreshKey]);

  return (
    <div>
      <Modal
        alignModel="center"
        openModal={openModal}
        setOpenModal={setOpenModal}
        style={{ width: "950px" }}
      >
        <ModalHeader setOpenModal={setOpenModal}>Article List</ModalHeader>
        <ModalBody>
          <TableScroll
            header={TABLE_HEAD_ARTICLE}
            data={articleListData}
            page={page}
            setPage={setPage as any}
            activeSort={activeSort}
            setActiveSort={setActiveSort}
            setGetChooseRow={setGetChooseRow}
            isLoading={isLoading}
            setGetNameColumn={setGetNameColumn}
          />
        </ModalBody>
      </Modal>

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
          <ConfirmLabArticleList
            getNameColumn={getNameColumn}
            setRefreshKey={setRefreshKey}
            setGetNameColumn={setGetNameColumn}
            getChooseRow={getChooseRow}
          />
        )}
      {/* ConfirmLab */}
    </div>
  );
};

export default CFMLabReceiveDate;
