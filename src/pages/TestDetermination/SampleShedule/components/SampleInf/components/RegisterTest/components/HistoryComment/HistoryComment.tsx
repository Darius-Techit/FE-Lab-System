import { useEffect, useState } from "react";
import TableScroll from "../../../../../../../../../components/Table/TableScroll";
import {
  IRegisterTest,
  TABLE_HEAD_HISTORY_COMMENT,
} from "../../../../../../../../../interface/RegisterTest";
import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
import { ConvertDate } from "../../../../../../../../../utils/helper/convert";

type Props = {
  registerTestData: IRegisterTest;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
};

const HistoryComment = ({
  registerTestData,
  getNameColumn,
  setGetNameColumn,
}: Props) => {
  const [page, setPage] = useState<number>(1);
  const [openModalHistoryComment, setOpenModalHistoryComment] = useState(false);
  const [historyCommentListData, setHistoryCommentListData] = useState<any[]>(
    []
  );
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD_HISTORY_COMMENT[5].state,
    sortOrder: "desc",
  });
  const [isLoading, setIsLoading] = useState(false);

  const getRegisterTestHistoryComment = async () => {
    setIsLoading(false);
    try {
      const response = await RegisterTestApi.getRegisterTestHistoryComment(
        page,
        {
          ID_Register_Test: registerTestData.ID_Register_Test,
          Lab_No: registerTestData.Lab_No,
          Department_Name: getNameColumn === "Lab_Comment" ? "Lab" : "FD",
          activeSort,
        }
      );
      if (response.data.status === 200) {
        const transferData = response.data.data.map((item: any) => {
          return {
            Lab_No: item.Lab_No,
            Department_Name: item.Department_Name,
            Status: item.Status,
            Comment: item.Comment,
            Created_User: item.Created_User,
            Dated_User: ConvertDate(item.Dated_User),
          };
        });

        if (page === 1) {
          setHistoryCommentListData(transferData);
        } else {
          setHistoryCommentListData((prev: any[]) => [
            ...prev,
            ...transferData,
          ]);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (getNameColumn === "Lab_Comment" || getNameColumn === "Staff_Comment") {
      getRegisterTestHistoryComment();
    }
  }, [page]);

  useEffect(() => {
    if (getNameColumn === "Lab_Comment" || getNameColumn === "Staff_Comment") {
      setPage(1);
      getRegisterTestHistoryComment();
    }
  }, [activeSort]);

  useEffect(() => {
    if (getNameColumn === "Lab_Comment" || getNameColumn === "Staff_Comment") {
      setPage(1);
      getRegisterTestHistoryComment();
      setOpenModalHistoryComment(!openModalHistoryComment);
    }
  }, [getNameColumn]);

  useEffect(() => {
    if (!openModalHistoryComment) {
      setGetNameColumn("");
    }
  }, [openModalHistoryComment]);

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalHistoryComment}
        setOpenModal={setOpenModalHistoryComment}
        style={{ width: "850px" }}
      >
        <ModalHeader setOpenModal={setOpenModalHistoryComment}>
          History Comment
        </ModalHeader>
        <ModalBody>
          <TableScroll
            header={TABLE_HEAD_HISTORY_COMMENT}
            data={historyCommentListData}
            page={page}
            setPage={setPage as any}
            activeSort={activeSort}
            setActiveSort={setActiveSort}
            isLoading={isLoading}
          />
        </ModalBody>
      </Modal>
    </>
  );
};

export default HistoryComment;
