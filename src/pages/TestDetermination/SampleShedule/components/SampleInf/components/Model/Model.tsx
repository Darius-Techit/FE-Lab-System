import { useEffect, useState } from "react";
import { ISampleInf } from "../../../../../../../interface/SampleShedule";
import SampleSheduleApi from "../../../../../../../api/SampleSchedule/SampleShedule";
import Modal from "../../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../../components/Modal/ModalBody";
import TableScroll from "../../../../../../../components/Table/TableScroll";

const TABLE_HEAD = [
  {
    name: "Model Number",
    state: "Model_Number",
  },
  {
    name: "Model Name",
    state: "Model_Name",
  },
  {
    name: "Main Sub",
    state: "Main_Sub",
  },
  {
    name: "Article",
    state: "Article",
  },
  {
    name: "Material Way ID",
    state: "Material_Way",
  },
];

type Props = {
  openModal: boolean;
  setOpenModal: (item: boolean) => void;
  data: ISampleInf;
};

const Model = ({ openModal, setOpenModal, data }: Props) => {
  const [modelData, setModelData] = useState<any[]>([]);
  const [page, setPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState(false);

  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD[0].state,
    sortOrder: "asc",
  });

  const getModel = async (data: ISampleInf) => {
    setIsLoading(true);
    try {
      const res = await SampleSheduleApi.getModel(
        page,
        data.Article,
        activeSort
      );

      setIsLoading(false);
      if (res.data.data.model.length !== 0) {
        if (page === 1) {
          setModelData(res.data.data.model);
        } else {
          setModelData((prev: any[]) => [...prev, ...res.data.data.model]);
        }
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (Object.entries(data).length !== 0) {
      getModel(data);
    }
  }, [page, data, activeSort]);

  useEffect(() => {
    setPage(1);
  }, [activeSort]);

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModal}
        setOpenModal={setOpenModal}
        style={{ width: "700px" }}
      >
        <ModalHeader setOpenModal={setOpenModal}>Model</ModalHeader>
        <ModalBody>
          <TableScroll
            header={TABLE_HEAD}
            data={modelData}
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

export default Model;
