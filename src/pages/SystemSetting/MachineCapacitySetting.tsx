import { useEffect, useState } from "react";

import Typography from "../../components/common/Typography";
import Card from "../../components/common/Card";
import { IMachineCapacitySetting } from "../../utils/interface/MachineCapacitySetting";
import MachineCapacitySettingSearch from "../../components/SystemSetting/MachineCapacitySetting/MachineCapacitySettingSearch";
import MachineCapacitySettingTable from "../../components/SystemSetting/MachineCapacitySetting/MachineCapacitySettingTable";
import MachineCapacitySettingMachinePer from "../../components/SystemSetting/MachineCapacitySetting/MachineCapacitySettingMachinePer";
import MachineCapacitySettingCircleTime from "../../components/SystemSetting/MachineCapacitySetting/MachineCapacitySettingCircleTime";

import {
  MACHINE_CAPACITY_ACTIVE_SORT,
  MACHINE_CAPACITY_TABLE,
} from "../../utils/contanst/MachineCapacitySetting";

const MachineCapacitySetting = () => {
  const [machineCapacityData, setMachineCapacityData] = useState<
    IMachineCapacitySetting[]
  >([]);
  const [activeSort, setActiveSort] = useState(MACHINE_CAPACITY_ACTIVE_SORT);
  const [getChooseRow, setGetChooseRow] = useState<
    IMachineCapacitySetting | any
  >({});
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [clickColumn, setClickColumn] = useState<string>("");
  const [openModalMachinePer, setOpenModalMachinePer] =
    useState<boolean>(false);
  const [openModalCircleTime, setOpenModalCircleTime] =
    useState<boolean>(false);

  // ACTION
  useEffect(() => {
    if (getChooseRow && Object.keys(getChooseRow).length !== 0) {
      switch (clickColumn) {
        case "Machine_Per":
          onClickMachinePer(getChooseRow);
          break;
        case "Circle_Time":
          onClickCircleTime(getChooseRow);
          break;
        default:
          break;
      }
    }
  }, [clickColumn, getChooseRow]);

  const onClickMachinePer = (getChooseRow: IMachineCapacitySetting) => {
    if (getChooseRow && Object.keys(getChooseRow).length !== 0) {
      setOpenModalMachinePer(!openModalMachinePer);
    }
  };

  const onClickCircleTime = (getChooseRow: IMachineCapacitySetting) => {
    if (getChooseRow && Object.keys(getChooseRow).length !== 0) {
      setOpenModalCircleTime(!openModalCircleTime);
    }
  };
  // ACTION

  return (
    <div>
      <Card>
        <Typography
          name={"Machine Capacity Setting"}
          className={"text-2xl font-bold subpixel-antialiased mb-5"}
        />

        <MachineCapacitySettingSearch
          page={page}
          setMachineCapacityData={setMachineCapacityData}
          setPage={setPage as any}
          activeSort={activeSort}
          setIsLoading={setIsLoading}
          refreshKey={refreshKey}
        />

        <MachineCapacitySettingTable
          header={MACHINE_CAPACITY_TABLE}
          activeSort={activeSort}
          setActiveSort={setActiveSort}
          setGetChooseRow={setGetChooseRow}
          isLoading={isLoading}
          page={page}
          setPage={setPage as any}
          data={machineCapacityData}
          setClickColumn={setClickColumn}
        />
      </Card>

      {/* MACHINE PER */}
      <MachineCapacitySettingMachinePer
        modal={openModalMachinePer}
        setModal={setOpenModalMachinePer}
        data={getChooseRow}
        setRefreshKey={setRefreshKey}
      />
      {/* MACHINE PER */}

      {/* CIRCLE TIME */}
      <MachineCapacitySettingCircleTime
        modal={openModalCircleTime}
        setModal={setOpenModalCircleTime}
        data={getChooseRow}
        setRefreshKey={setRefreshKey}
      />
      {/* CIRCLE TIME */}
    </div>
  );
};

export default MachineCapacitySetting;
