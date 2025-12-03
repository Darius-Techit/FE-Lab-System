import { useEffect, useState } from "react";
import {
  ISampleTestSummary,
  TABLE_FAIL_LR,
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

const Fail = ({ getNameColumn, setGetNameColumn, getChooseRow }: Props) => {
  const [failLRData, setFailLRData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [openModalFailLR, setOpenModalFailLR] = useState<boolean>(false);

  const getFailLR = async () => {
    setIsLoading(true);
    try {
      let formType =
        getNameColumn === "LR_Fail_FGT"
          ? "FGT"
          : getNameColumn === "LR_Fail_CMA"
          ? "CMA"
          : "CT09";
      const res = await SampleTestSummaryApi.getFailLR(
        formType,
        getChooseRow.Article
      );
      setIsLoading(false);
      if (res.data.status === 200) {
        setFailLRData(res.data.data);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (
      ["LR_Fail_FGT", "LR_Fail_CMA", "LR_Fail_CT09"].includes(getNameColumn)
    ) {
      setOpenModalFailLR(!openModalFailLR);
      getFailLR();
    }
  }, [getNameColumn]);

  useEffect(() => {
    if (!openModalFailLR) {
      setGetNameColumn("");
    }
  }, [openModalFailLR]);

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalFailLR}
        setOpenModal={setOpenModalFailLR}
        style={{ width: "700px" }}
      >
        <ModalHeader setOpenModal={setOpenModalFailLR}>FailLR</ModalHeader>
        <ModalBody>
          <Table
            header={TABLE_FAIL_LR}
            data={failLRData}
            isLoading={isLoading}
          />
        </ModalBody>
      </Modal>
    </>
  );
};

export default Fail;
