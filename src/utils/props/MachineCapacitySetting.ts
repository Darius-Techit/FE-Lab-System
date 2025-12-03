import { IMachineCapacitySetting } from "../interface/MachineCapacitySetting";
import { TableProps } from "./Table";

export type MachineCapacitySettingSearchProps = {
  page: number;
  setMachineCapacityData: (data: IMachineCapacitySetting[] | any) => void;
  setPage: (data: Object) => void;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
  refreshKey: number;
};

export type MachineCapacitySettingTableProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  setActiveSort: (data: any) => void;
  setGetChooseRow?: (data: any) => void;
  isLoading: boolean;
  page: number;
  setPage: (data: any) => void;
  data: IMachineCapacitySetting[];
  setClickColumn: (column: string) => void;
};

export type MachineCapacitySettingTableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type MachineCapacitySettingTableBodyProps = {
  header: TableProps[];
  data: IMachineCapacitySetting[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  setClickColumn: (column: string) => void;
};

export type MachineCapacitySettingMachinePerProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IMachineCapacitySetting;
  setRefreshKey: (item: any) => void;
};

export type MachineCapacitySettingCircleTimeProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IMachineCapacitySetting;
  setRefreshKey: (item: any) => void;
};
