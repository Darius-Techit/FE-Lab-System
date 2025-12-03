import { useEffect, useState } from "react";
import {
  ISampleTestSummary,
  TABLE_PENDING,
} from "../../../../../interface/SampleTestSummary";
import Modal from "../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../components/Modal/ModalBody";
import Table from "./components/Table/Table";
import SampleTestSummaryApi from "../../../../../api/SampleTestSummary/SampleTestSummary";

type Props = {
  getChooseRow: ISampleTestSummary;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
};

const Pending = ({ getNameColumn, setGetNameColumn, getChooseRow }: Props) => {
  const [pendingData, setPendingData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  // console.log(getChooseRow);
  const [openModalPending, setOpenModalPending] = useState<boolean>(false);

  const getPending = async () => {
    setIsLoading(true);
    try {
      let formType =
        getNameColumn === "Pending_FGT"
          ? "FGT"
          : getNameColumn === "Pending_CMA"
          ? "CMA"
          : "CT09";
      const res = await SampleTestSummaryApi.getPending(
        formType,
        getChooseRow.Article
      );
      setIsLoading(false);
      if (res.data.status === 200) {
        setPendingData(res.data.data);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (
      ["Pending_FGT", "Pending_CMA", "Pending_CT09"].includes(getNameColumn)
    ) {
      setOpenModalPending(!openModalPending);
      getPending();
    }
  }, [getNameColumn]);

  useEffect(() => {
    if (!openModalPending) {
      setGetNameColumn("");
    }
  }, [openModalPending]);

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalPending}
        setOpenModal={setOpenModalPending}
        style={{ width: "700px" }}
      >
        <ModalHeader setOpenModal={setOpenModalPending}>PENDING</ModalHeader>
        <ModalBody>
          <Table
            header={TABLE_PENDING}
            data={pendingData}
            isLoading={isLoading}
          />
        </ModalBody>
      </Modal>
    </>
  );
};

export default Pending;
