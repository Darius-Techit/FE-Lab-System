import { useEffect, useState } from "react";
import { ITestAssignment } from "../../../../../../../interface/TestAssignment";
import Modal from "../../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../../components/Modal/ModalHeader";
import Button from "../../../../../../../components/common/Button";
import ModalBody from "../../../../../../../components/Modal/ModalBody";
import Input from "../../../../../../../components/common/Input";

import { Toast } from "../../../../../../../utils/helper/Toasts";
import TestAssignmentApi from "../../../../../../../api/TestAssignment/TestAssignment";

type Props = {
  finishedGoodData: ITestAssignment;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};

const TestDate = ({
  finishedGoodData,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
}: Props) => {
  const [openModalTestDate, setopenModalTestDate] = useState<boolean>(false);
  const [selectedTestDate, setSelectedTestDate] = useState("");

  useEffect(() => {
    if (getNameColumn === "Test_Date") {
      setopenModalTestDate(!openModalTestDate);
      if (finishedGoodData.Test_Date && finishedGoodData.Test_Date !== null) {
        setSelectedTestDate(
          new Date(finishedGoodData.Test_Date).toISOString().slice(0, 10)
        );
      } else {
        setSelectedTestDate(new Date().toISOString().slice(0, 10));
      }
    }
  }, [getNameColumn, finishedGoodData]);

  useEffect(() => {
    if (!openModalTestDate) {
      setGetNameColumn("");
    }
  }, [openModalTestDate]);

  const onChangeTestDate = async (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setSelectedTestDate(e.target.value);
  };

  const addUpdateFinishedGoodTestDate = async () => {
    try {
      const response = await TestAssignmentApi.addUpdateFinishedGoodTestDate({
        Machine_Name: finishedGoodData.Machine_Name,
        Machine_No: finishedGoodData.Machine_No,
        Method_Name: finishedGoodData.Method_Name,
        Lab_No: finishedGoodData.Lab_No,
        Article: finishedGoodData.Article,
        Stage: finishedGoodData.Stage,
        ID_Register_Test: finishedGoodData.ID_Register_Test,
        Season: finishedGoodData.Season,
        Test_Date: selectedTestDate,
      });
      if (response.data.status === 200) {
        Toast.fire({
          icon: "success",
          title: response.data.message,
        });
        // console.log(response.data);
        setopenModalTestDate(!openModalTestDate);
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
    addUpdateFinishedGoodTestDate();
  };

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalTestDate}
        setOpenModal={setopenModalTestDate}
        style={{ width: "300px" }}
      >
        <ModalHeader setOpenModal={setopenModalTestDate}>Test Date</ModalHeader>
        <ModalBody>
          <Input
            label={"Test Date"}
            type="date"
            name="Test_Date"
            value={selectedTestDate}
            onChange={(e: any) => onChangeTestDate(e)}
            readonly={true}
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
            onClick={() => setopenModalTestDate(!openModalTestDate)}
          />
        </div>
      </Modal>
    </>
  );
};

export default TestDate;
