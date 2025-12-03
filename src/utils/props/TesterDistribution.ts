import { ITesterDistribution } from "../interface/TesterDistribution";
import { TableProps } from "./Table";

export type TesterDistributionSearchProps = {
  page: number;
  setMachineTypeData: (data: ITesterDistribution[] | any) => void;
  setPage: (data: Object) => void;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
  refreshKey: number;
};

export type TesterDistributionTableProps = {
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
  data: ITesterDistribution[];
  setClickColumn: (column: string) => void;
};

export type TesterDistributionTableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type TesterDistributionTableBodyProps = {
  header: TableProps[];
  data: ITesterDistribution[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  setClickColumn: (column: string) => void;
};

export type TesterDistributionFormProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: ITesterDistribution;
  setRefreshKey: (item: any) => void;
};
