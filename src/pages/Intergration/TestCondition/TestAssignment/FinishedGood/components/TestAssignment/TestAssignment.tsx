import { useEffect, useRef, useState } from "react";

import Select from "../../../../../../../components/common/Select";
import {
  ICapacity,
  IMachineCondition,
  ListMachineName,
  MachineItem,
  MachineStatus,
  TABLE_CAPACITY,
} from "../../../../../../../interface/TestAssignment";
import Button from "../../../../../../../components/common/Button";
import { TbBellRingingFilled } from "react-icons/tb";
import { Toast } from "../../../../../../../utils/helper/Toasts";
import TestAssignmentApi from "../../../../../../../api/TestAssignment/TestAssignment";

type Props = {
  selectedMachine: IMachineCondition;
  setSelectedMachine: (data: IMachineCondition) => void;
  setRefreshKey: (item: any) => void;
};

const TestAssignment = ({
  selectedMachine,
  setSelectedMachine,
  setRefreshKey,
}: Props) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [showModalMachineNo, setShowModalMachineNo] = useState<boolean>(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [listMachineName, setListMachineName] = useState<ListMachineName | any>(
    []
  );
  const [machineTypeName, setMachineTypeName] = useState<MachineItem[]>([]);
  const [machineStatus, setMachineStatus] = useState<MachineStatus | any>([]);
  const [selectedStatus, setSelectedStatus] = useState<MachineStatus | null>(
    null
  );
  const [selectedMachineNo, setSelectedMachineNo] = useState("");
  const [activeMachineNo, setActiveMachineNo] = useState<string>("");
  const [dataCapacity, setDataCapacity] = useState<ICapacity[]>([]);

  const getFinishedGoodMachineName = async () => {
    try {
      const response = await TestAssignmentApi.getFinishedGoodMachineName();
      if (response.data.status === 200) {
        const updateListMachineName = response.data.data.map((item: any) => ({
          value: item.Machine_Name,
          name: item.Machine_Name,
        }));
        setListMachineName([{ value: "", name: "" }, ...updateListMachineName]);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const getFinishedGoodMachineCapacity = async () => {
    try {
      const response = await TestAssignmentApi.getFinishedGoodMachineCapacity();
      if (response.data.status === 200) {
        setDataCapacity(response.data.data);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const handleMachineChange = async (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    try {
      const machineName = event.target.value;
      const response = await TestAssignmentApi.getFinishedGoodMachineTypeName(
        machineName
      );
      if (response.data.status === 200) {
        setSelectedMachine({
          ...selectedMachine,
          Machine_Name: machineName,
          Machine_No: "",
        });
        setMachineTypeName(response.data.data);
        setShowModalMachineNo(false);
        setSelectedMachineNo("");
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const handleMachineCondition = async (machineNo: string) => {
    try {
      setActiveMachineNo(machineNo);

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
            // top: rect.top + window.scrollY - 365,
            // left: rect.right + 10 + window.scrollX,
            top: rect.top + window.scrollY - 365,
            left: rect.width + 10,
          };
          if (showModalMachineNo) {
            setShowModalMachineNo(false);
            setTimeout(() => {
              setPosition(newPosition);
              setShowModalMachineNo(true);
            }, 0);
          } else {
            setPosition(newPosition);
            setShowModalMachineNo(true);
          }
        }
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const onSaveMachineStatus = async () => {
    try {
      const updateStatusMachineNo = machineTypeName
        .map((item) => {
          if (item.Machine_No === activeMachineNo) {
            return {
              ...item,
              ID_Machine_Status: selectedStatus?.id,
            };
          }
          return null;
        })
        .filter((item) => item !== null)[0];

      const response = await TestAssignmentApi.updateFinishedGoodMachineStatus({
        ...updateStatusMachineNo,
      });

      if (response.data.status === 200) {
        Toast.fire({
          icon: "success",
          title: response.data.message,
        });
        setMachineTypeName((prev) =>
          prev.map((item) =>
            item.Machine_No === activeMachineNo
              ? { ...item, ID_Machine_Status: selectedStatus?.id ?? null }
              : item
          )
        );
        setRefreshKey((oldKey: any) => oldKey + 1);
        setShowModalMachineNo(false);
        setSelectedStatus(null);
      } else {
        Toast.fire({
          icon: "error",
          title: response.data.message,
        });
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    getFinishedGoodMachineCapacity();
    getFinishedGoodMachineName();
  }, []);

  const handleSearchMachineNo = async (item: MachineItem) => {
    if (selectedMachine.Machine_No !== item.Machine_No) {
      setSelectedMachine({
        ...selectedMachine,
        Machine_Name: item.Machine_Name,
        Machine_No: item.Machine_No,
      });

      setSelectedMachineNo(item.Machine_No);
    } else {
      setSelectedMachine({
        ...selectedMachine,
        Machine_Name: item.Machine_Name,
        Machine_No: "",
      });

      setSelectedMachineNo("");
    }
  };

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div>
          <Select
            label={"Machine Name"}
            name="Machine_Name"
            options={listMachineName}
            classNameLabel=""
            customClassNameSelect=" w-full uppercase !text-[13px]"
            value={selectedMachine?.Machine_Name}
            onChange={handleMachineChange}
          />
        </div>

        <div>
          {machineTypeName.length > 0 ? (
            <>
              <label className="whitespace-nowrap block text-sm font-medium mb-2">
                Machine Condition
              </label>
              <div ref={cardRef} className="">
                {machineTypeName?.map((item, index) => {
                  const isSelected = selectedMachineNo === item.Machine_No;

                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between mb-2 gap-2 cursor-pointer"
                    >
                      <div
                        onClick={() => {
                          handleMachineCondition(item.Machine_No);
                        }}
                      >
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
                        } text-white text-[16px] align-middle pt-3 pb-2 cursor-pointer w-full`}
                        onClick={() => {
                          handleSearchMachineNo(item);
                        }}
                      >
                        {item.Machine_No}
                      </div>
                      <div>
                        {isSelected ? (
                          <div>
                            <span className="relative flex size-3">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                              <span className="relative inline-flex size-3 rounded-full bg-green-500"></span>
                            </span>
                          </div>
                        ) : (
                          <div className="w-[12px]"></div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="max-h-[350px] overflow-x-auto">
              <table className="w-full min-w-max text-left mb-3 ">
                <thead>
                  <tr>
                    {TABLE_CAPACITY.map((item, index) => (
                      <th
                        key={index}
                        className=" border-blue-gray-100 bg-blue-gray-50/50 py-4 px-6"
                      >
                        <div className="flex justify-center items-center gap-2">
                          {item.name}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dataCapacity?.map((item, index) => {
                    return (
                      <tr key={index}>
                        <td className="px-2 py-4 w-16">{item.Machine_Name}</td>
                        <td
                          className={`${
                            item.Received > item.Target
                              ? "text-red-600"
                              : "text-green-600"
                          } px-2 py-4 text-center w-1`}
                        >
                          {item.Received}/{item.Target}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
        {showModalMachineNo && (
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
                    isSelected ? "ring-2 ring-black" : ""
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
                  onClick={() => setShowModalMachineNo(false)}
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
