import { useEffect, useRef, useState } from "react";
import Select from "../../../../../../../components/common/Select";
import Typography from "../../../../../../../components/common/Typography";
import {
  ListMachineName,
  MachineItem,
  MachineStatus,
} from "../../../../../../../interface/TestAssignment";
import Button from "../../../../../../../components/common/Button";
import { TbBellRingingFilled } from "react-icons/tb";
import { Toast } from "../../../../../../../utils/helper/Toasts";
import TestAssignmentApi from "../../../../../../../api/TestAssignment/TestAssignment";

type Props = {
  selectedMachine: string;
  setSelectedMachine: (value: string) => void;
  setRefreshKey: (item: any) => void;
};

const TestAssignment = ({
  setSelectedMachine,
  selectedMachine,
  setRefreshKey,
}: Props) => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const cardRef = useRef<HTMLDivElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [listMachineName, setListMachineName] = useState<ListMachineName | any>(
    []
  );
  const [machineTypeName, setMachineTypeName] = useState<MachineItem[]>([]);
  const [machineStatus, setMachineStatus] = useState<MachineStatus | any>([]);
  const [selectedStatus, setSelectedStatus] = useState<MachineStatus | null>(
    null
  );

  const [currentMachineNo, setCurrentMachineNo] = useState<string>("");

  useEffect(() => {
    const fetchMachineName = async () => {
      try {
        const response = await TestAssignmentApi.getFinishedGoodMachineName();
        if (response.data.status === 200) {
          const updateListMachineName = response.data.data.map((item: any) => ({
            value: item.Machine_Name,
            name: item.Machine_Name,
          }));
          setListMachineName([
            { value: "", name: "" },
            ...updateListMachineName,
          ]);
        }
      } catch (error: any) {
        console.log(error);
      }
    };

    fetchMachineName();
  }, []);

  const handleMachineChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedMachine(event.target.value);
  };

  useEffect(() => {
    const fetchMahicheTypeName = async () => {
      try {
        const response = await TestAssignmentApi.getFinishedGoodMachineTypeName(
          selectedMachine
        );
        if (response.data.status === 200) {
          setMachineTypeName(response.data.data);
        }
      } catch (error) {
        console.error(error);
      }
    };
    setShowModal(false);

    fetchMahicheTypeName();
  }, [selectedMachine]);

  const getFinishedGoodStatus = async () => {
    try {
      const response = await TestAssignmentApi.getFinishedGoodStatus();
      if (response.data.status === 200) {
        const updateMachineStatus = response.data.data.map((item: any) => ({
          id: item.ID_Machine_Status,
          name: item.Name_Status,
        }));
        setMachineStatus(updateMachineStatus);
        if (cardRef.current) {
          const rect = cardRef.current.getBoundingClientRect();
          const newPosition = {
            top: rect.top + window.scrollY - 60,
            left: rect.right + 10 + window.scrollX,
          };
          if (showModal) {
            setShowModal(false);
            setTimeout(() => {
              setPosition(newPosition);
              setShowModal(true);
            }, 0);
          } else {
            setPosition(newPosition);
            setShowModal(true);
          }
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const HandleMachineCondition = (item: string) => {
    setCurrentMachineNo(item);
    getFinishedGoodStatus();
  };

  const onSaveMachineStatus = () => {
    const currentTypeName = machineTypeName.find(
      (item) => item.Machine_No === currentMachineNo
    );

    const updateFinishedGoodMachineStatus = async () => {
      try {
        const response =
          await TestAssignmentApi.updateFinishedGoodMachineStatus({
            Machine_No: currentMachineNo,
            ID_Machine_Status: selectedStatus?.id,
            Machine_Name: currentTypeName?.Machine_Name,
          });
        if (response.data.status === 200) {
          Toast.fire({
            icon: "success",
            title: response.data.message,
          });
          setMachineTypeName((prev) =>
            prev.map((item) =>
              item.Machine_No === currentMachineNo
                ? { ...item, ID_Machine_Status: selectedStatus?.id ?? null }
                : item
            )
          );
          setRefreshKey((oldKey: any) => oldKey + 1);
          setShowModal(false);
          setSelectedStatus(null);
        } else {
          Toast.fire({
            icon: "error",
            title: response.data.message,
          });
        }
      } catch (error) {
        console.error(error);
      }
    };

    updateFinishedGoodMachineStatus();
  };

  return (
    <>
      <div className="w-[15%] mr-5 flex flex-col gap-6">
        <div className="text-center bg-[#ffc000] align-middle rounded-[8px]">
          <Typography
            name="TEST ASSISSMENT"
            className="pt-3 pb-2 text-[14px] font-bold text-black"
          />
        </div>
        <div>
          <Select
            label={"Machine Name"}
            name="Machine_Name"
            options={listMachineName}
            classNameLabel=""
            customClassNameSelect=" w-full uppercase !text-[13px]"
            value={selectedMachine}
            onChange={handleMachineChange}
          />
        </div>

        <div>
          {machineTypeName.length > 0 && (
            <label className="whitespace-nowrap block text-sm font-medium mb-2">
              Machine Condition
            </label>
          )}

          <div ref={cardRef} className="">
            {machineTypeName?.map((item, index) => {
              return (
                <div
                  key={index}
                  className="flex items-center justify-center mb-2 ml-5 cursor-pointer"
                  onClick={() => {
                    HandleMachineCondition(item.Machine_No);
                  }}
                >
                  <div>
                    <TbBellRingingFilled className="text-2xl" />
                  </div>
                  <div
                    className={`text-center ${
                      item.ID_Machine_Status === 1 ||
                      item.ID_Machine_Status === null
                        ? "bg-[#2f5597]"
                        : item.ID_Machine_Status === 2
                        ? "bg-[#00d661]"
                        : item.ID_Machine_Status === 3
                        ? "bg-[#ff2718]"
                        : "bg-[#bf9000]"
                    } text-white text-[16px] align-middle pt-3 pb-2 cursor-pointer ml-5 w-full`}
                  >
                    {item.Machine_No}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        {showModal && (
          <div
            ref={modalRef}
            style={{
              position: "absolute",
              top: position.top,
              left: position.left,
              background: "white",
              border: "1px solid #ccc",
              padding: "10px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              zIndex: 1000,
            }}
          >
            {machineStatus?.map((item: MachineStatus, index: number) => {
              const isSelected = selectedStatus?.id === item.id;
              return (
                <div
                  key={index}
                  onClick={() => setSelectedStatus(item)}
                  className={`p-3 text-center ${
                    item.id === 1
                      ? "bg-[#2f5597]"
                      : item.id === 2
                      ? "bg-[#00d661]"
                      : item.id === 3
                      ? "bg-[#ff2718]"
                      : "bg-[#bf9000]"
                  } ${
                    isSelected ? "ring-2 ring-yellow-400" : ""
                  } mb-2 text-white text-[12px] cursor-pointer`}
                >
                  {item.name}
                </div>
              );
            })}

            <div className="flex justify-between gap-2">
              <div className="bg-[#dae3f3]">
                <Button
                  label="SAVE"
                  type={"button"}
                  className="!text-[#00b050] font-bold text-[12px]"
                  onClick={() => onSaveMachineStatus()}
                />
              </div>
              <div className="bg-[#dae3f3]">
                <Button
                  label="CANCEL"
                  type={"button"}
                  className="!text-[#ff0000] font-bold text-[12px]"
                  onClick={() => setShowModal(false)}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default TestAssignment;
