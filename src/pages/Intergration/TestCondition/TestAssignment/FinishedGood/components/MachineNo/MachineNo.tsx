import { useState, useEffect } from "react";
import ModalHeader from "../../../../../../../components/Modal/ModalHeader";
import Modal from "../../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../../components/Modal/ModalBody";
import Button from "../../../../../../../components/common/Button";
import { ITestAssignment } from "../../../../../../../interface/TestAssignment";
import Select from "../../../../../../../components/common/Select";
import { Toast } from "../../../../../../../utils/helper/Toasts";
import TestAssignmentApi from "../../../../../../../api/TestAssignment/TestAssignment";

type Props = {
  finishedGoodData: ITestAssignment;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};

type MachineListItem = {
  value: string;
  name: string;
};

const MachineNo = ({
  finishedGoodData,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
}: Props) => {
  const [openModalMachineNo, setopenModalMachineNo] = useState<boolean>(false);
  const [listMachineNo, setListMachineNo] = useState<MachineListItem[]>([]);
  const [selectedMachineNo, setSelectedMachineNo] = useState("");
  const fetchMahicheTypeName = async (finishedGoodData: ITestAssignment) => {
    try {
      const response = await TestAssignmentApi.getFinishedGoodMachineTypeName(
        finishedGoodData.Machine_Name
      );
      if (response.data.status === 200) {
        const updateListMachineNo = response.data.data.map((item: any) => ({
          value: item.Machine_No,
          name: item.Machine_No,
        }));
        setListMachineNo(updateListMachineNo);
      }
    } catch (error) {}
  };

  useEffect(() => {
    if (getNameColumn === "Machine_No") {
      fetchMahicheTypeName(finishedGoodData);
      setopenModalMachineNo(!openModalMachineNo);
      setSelectedMachineNo(finishedGoodData.Machine_No);
    }
  }, [getNameColumn, finishedGoodData]);

  useEffect(() => {
    if (!openModalMachineNo) {
      setGetNameColumn("");
      setSelectedMachineNo("");
    }
  }, [openModalMachineNo]);

  const handleMachineNo = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedMachineNo(event.target.value);
  };

  const addUpdateFinishedGoodMachineNo = async () => {
    try {
      const response = await TestAssignmentApi.addUpdateFinishedGoodMachineNo({
        Machine_Name: finishedGoodData.Machine_Name,
        Machine_No: selectedMachineNo,
        Method_Name: finishedGoodData.Method_Name,
        Lab_No: finishedGoodData.Lab_No,
        Article: finishedGoodData.Article,
        Stage: finishedGoodData.Stage,
        ID_Register_Test: finishedGoodData.ID_Register_Test,
        Season: finishedGoodData.Season,
      });
      if (response.data.status === 200) {
        Toast.fire({
          icon: "success",
          title: response.data.message,
        });
        setopenModalMachineNo(!openModalMachineNo);
        setRefreshKey((oldKey: any) => oldKey + 1);
      } else {
        Toast.fire({
          icon: "error",
          title: response.data.message,
        });
        setRefreshKey((oldKey: any) => oldKey + 1);
      }
    } catch (error) {}
  };

  const onSave = () => {
    addUpdateFinishedGoodMachineNo();
  };

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalMachineNo}
        setOpenModal={setopenModalMachineNo}
        style={{ width: "300px" }}
      >
        <ModalHeader setOpenModal={setopenModalMachineNo}>
          Show Machine No
        </ModalHeader>
        <ModalBody>
          <Select
            label={"Machine No"}
            name="Machine_No"
            options={listMachineNo}
            value={selectedMachineNo}
            readOnly={listMachineNo.length > 1 ? false : true}
            onChange={handleMachineNo}
          />
        </ModalBody>
        <div className="flex gap-2 justify-end items-center px-4 pt-4 pb-2 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
          <Button
            label={"Save"}
            type="button"
            className={`${
              listMachineNo.length > 1 ? "block" : "hidden"
            } text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2`}
            // onClick={() => setopenModalMachineNo(!openModalMachineNo)}
            onClick={onSave}
          />
          <Button
            label={"Close"}
            type="button"
            className="text-white bg-gradient-to-r from-[#ff0000] via-[#ff0000] to-[#ff0000] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
            onClick={() => setopenModalMachineNo(!openModalMachineNo)}
          />
        </div>
      </Modal>
    </>
  );
};

export default MachineNo;
