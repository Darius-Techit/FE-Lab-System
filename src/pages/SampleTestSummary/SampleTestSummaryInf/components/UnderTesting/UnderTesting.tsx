import { useEffect, useState } from "react";
import {
  ISampleTestSummary,
  TABLE_UNDER_TESTING,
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
const UnderTesting = ({
  getNameColumn,
  setGetNameColumn,
  getChooseRow,
}: Props) => {
  const [underTestingData, setUnderTestingDataData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [openModalUnderTesting, setOpenModalUnderTesting] =
    useState<boolean>(false);

  const getUnderTesting = async () => {
    setIsLoading(true);
    try {
      let formType =
        getNameColumn === "Under_Testing_FGT"
          ? "FGT"
          : getNameColumn === "Under_Testing_CMA"
          ? "CMA"
          : "CT09";
      const res = await SampleTestSummaryApi.getUnderTesting(
        formType,
        getChooseRow.Article
      );
      setIsLoading(false);
      if (res.data.status === 200) {
        setUnderTestingDataData(res.data.data);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (
      ["Under_Testing_FGT", "Under_Testing_CMA", "Under_Testing_CT09"].includes(
        getNameColumn
      )
    ) {
      setOpenModalUnderTesting(!openModalUnderTesting);
      getUnderTesting();
    }
  }, [getNameColumn]);

  useEffect(() => {
    if (!openModalUnderTesting) {
      setGetNameColumn("");
    }
  }, [openModalUnderTesting]);

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalUnderTesting}
        setOpenModal={setOpenModalUnderTesting}
        style={{ width: "700px" }}
      >
        <ModalHeader setOpenModal={setOpenModalUnderTesting}>
          UnderTesting
        </ModalHeader>
        <ModalBody>
          <Table
            header={TABLE_UNDER_TESTING}
            data={underTestingData}
            isLoading={isLoading}
          />
        </ModalBody>
      </Modal>
    </>
  );
};

export default UnderTesting;
