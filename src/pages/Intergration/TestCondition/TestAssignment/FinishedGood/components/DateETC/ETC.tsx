import { useEffect, useState } from "react";
import { ITestAssignment } from "../../../../../../../interface/TestAssignment";
import Modal from "../../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../../components/Modal/ModalBody";
import Input from "../../../../../../../components/common/Input";
import Button from "../../../../../../../components/common/Button";
import { Toast } from "../../../../../../../utils/helper/Toasts";
import TestAssignmentApi from "../../../../../../../api/TestAssignment/TestAssignment";

type Props = {
  finishedGoodData: ITestAssignment;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};

const ETC = ({
  finishedGoodData,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
}: Props) => {
  const [openModalETC, setOpenModalETC] = useState<boolean>(false);
  const [selectedETC, setSelectedETC] = useState("");

  useEffect(() => {
    if (getNameColumn === "ETC") {
      setOpenModalETC(!openModalETC);
      if (finishedGoodData.ETC !== "") {
        setSelectedETC(
          new Date(finishedGoodData.ETC).toISOString().slice(0, 10)
        );
      } else {
        setSelectedETC(new Date().toISOString().slice(0, 10));
      }
    }
  }, [getNameColumn, finishedGoodData]);

  useEffect(() => {
    if (!openModalETC) {
      setGetNameColumn("");
    }
  }, [openModalETC]);

  const onChangeETC = async (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setSelectedETC(e.target.value);
  };

  const addUpdateFinishedGoodETC = async () => {
    try {
      const response = await TestAssignmentApi.addUpdateFinishedGoodETC({
        Machine_Name: finishedGoodData.Machine_Name,
        Machine_No: finishedGoodData.Machine_No,
        Method_Name: finishedGoodData.Method_Name,
        Lab_No: finishedGoodData.Lab_No,
        Article: finishedGoodData.Article,
        Stage: finishedGoodData.Stage,
        ID_Register_Test: finishedGoodData.ID_Register_Test,
        Season: finishedGoodData.Season,
        ETC: selectedETC,
      });
      if (response.data.status === 200) {
        Toast.fire({
          icon: "success",
          title: response.data.message,
        });
        // console.log(response.data);
        setOpenModalETC(!openModalETC);
        setRefreshKey((oldKey: any) => oldKey + 1);
      } else {
        Toast.fire({
          icon: "error",
          title: response.data.message,
        });
        setRefreshKey((oldKey: any) => oldKey + 1);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onSave = () => {
    addUpdateFinishedGoodETC();
  };

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalETC}
        setOpenModal={setOpenModalETC}
        style={{ width: "300px" }}
      >
        <ModalHeader setOpenModal={setOpenModalETC}>ETC</ModalHeader>
        <ModalBody>
          <Input
            label={"ETC"}
            type="date"
            name="ETC"
            value={selectedETC}
            onChange={(e: any) => onChangeETC(e)}
          />
        </ModalBody>
        <div className="flex gap-2 justify-end items-center px-4 pt-4 pb-2 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
          <Button
            label={"Save"}
            type="button"
            className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
            onClick={onSave}
          />
          <Button
            label={"Close"}
            type="button"
            className="text-white bg-gradient-to-r from-[#ff0000] via-[#ff0000] to-[#ff0000] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
            onClick={() => setOpenModalETC(!openModalETC)}
          />
        </div>
      </Modal>
    </>
  );
};

export default ETC;
