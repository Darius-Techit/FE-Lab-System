import { useEffect, useState } from "react";
import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";
import ModalHeader from "../../../../../../../../../components/Modal/ModalHeader";
import {
  FormTypeData,
  IRegisterTestMainArtList,
  TABLE_HEAD_MAIN_ART,
} from "../../../../../../../../../interface/RegisterTest";
import TableScroll from "./components/Table/TableScroll";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
import Select from "../../../../../../../../../components/common/Select";
import useContextMenu from "../../../../../../../../../hook/useContextMenu";
import { RootState } from "../../../../../../../../../store";
import { useAppSelector } from "../../../../../../../../../hook/useAppSelector";
import View from "./components/View/View";

type Props = {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  setSearchForRegisterTest: (data: any) => void;
};
const ShowMainArticle = ({
  openModal,
  setOpenModal,
  setSearchForRegisterTest,
}: Props) => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [articleListData, setArticleListData] = useState<any[]>([]);
  const [page, setPage] = useState<number>(1);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [getChooseRow, setGetChooseRow] = useState<
    IRegisterTestMainArtList | any
  >({});
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD_MAIN_ART[0].state,
    sortOrder: "asc",
  });
  const [typeChooseFormType, setTypeChooseFormType] = useState(
    FormTypeData[0].value
  );

  const [isLoading, setIsLoading] = useState(false);

  const { clicked, setClicked, points, setPoints, name, setName } =
    useContextMenu();

  const getRegisterTestShareSubArtList = async () => {
    setIsLoading(true);
    try {
      const response = await RegisterTestApi.getRegisterTestShareSubArtList(
        page,
        {
          Form_Type: typeChooseFormType,
          activeSort,
        }
      );
      if (response.data.status === 200) {
        setIsLoading(false);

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
    getRegisterTestShareSubArtList();
  }, [page, activeSort, refreshKey, typeChooseFormType]);

  useEffect(() => {
    setPage(1);
    // getRegisterTestShareSubArtList();
  }, [activeSort, refreshKey, typeChooseFormType]);

  return (
    <div>
      <Modal
        alignModel="center"
        openModal={openModal}
        setOpenModal={setOpenModal}
        style={{ width: "950px" }}
      >
        <ModalHeader setOpenModal={setOpenModal}>Article List</ModalHeader>
        <form
          className={`transition-all duration-500 ease-in-out overflow-hidden grid grid-cols-6 ml-5 lg:grid-cols-2 sm:grid-cols-1 gap-2`}
        >
          <div className="">
            <Select
              label={"Form Type"}
              name="Form_Type"
              options={FormTypeData}
              classNameLabel=""
              value={typeChooseFormType}
              onChange={(e) => setTypeChooseFormType(e.target.value)}
            />
          </div>
        </form>
        <ModalBody>
          <TableScroll
            header={TABLE_HEAD_MAIN_ART}
            data={articleListData}
            page={page}
            setPage={setPage as any}
            activeSort={activeSort}
            setActiveSort={setActiveSort}
            setClicked={setClicked}
            setPoints={setPoints}
            setName={setName}
            isLoading={isLoading}
            setRefreshKey={setRefreshKey}
            setGetChooseRow={setGetChooseRow}
          />
        </ModalBody>
      </Modal>

      {(user.permission === import.meta.env.VITE_SUPERVISOR ||
        user.department === import.meta.env.VITE_IT ||
        ["30716", "34303", "33275", "32071"].includes(user.userid)) && (
          <View
            name={name}
            clicked={clicked}
            points={points}
            getChooseRow={getChooseRow}
            setRefreshKey={setRefreshKey}
            setSearchForRegisterTest={setSearchForRegisterTest}
          />
        )}
    </div>
  );
};

export default ShowMainArticle;
