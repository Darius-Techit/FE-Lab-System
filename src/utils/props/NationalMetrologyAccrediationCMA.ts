import { ICMA } from "../interface/NationalMetrologyAccrediationCMA";
import { TableProps } from "./components/Table";

export type CMASearchProps = {
  page: number;
  setPage: (page: number) => void;
  setIsLoading: (item: boolean) => void;
  activeSort: { sortField: string; sortOrder: string };
  setCMAList: (data: ICMA[] | any) => void;
  refreshKey?: number;
  setRefreshKey: (item: number | any) => void;
  setCheckFunction: (item: string | null) => void;
  setModal: (item: boolean | any) => void;
  cmaDataSingle: ICMA;
};

export type CMATableProps = {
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
  data: ICMA[];
  setClickColumn: (column: string) => void;
  refreshKey: number;
};

export type CMATableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type CMATableBodyProps = {
  header: TableProps[];
  data: ICMA[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  setClickColumn: (column: string) => void;
};

export type CMAFormProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  checkFunction: string | any;
  data: ICMA;
  setRefreshKey: (item: number | any) => void;
};

export type CMAAttachmentProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: ICMA;
};

export type CMASentMailProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: ICMA;
};
