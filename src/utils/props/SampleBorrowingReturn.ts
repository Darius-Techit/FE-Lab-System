import {
  IReturn,
  IReturnFilter,
  IReturnLabConfirmBell,
} from "../interface/SampleBorrowingReturn";
import { TableProps } from "./components/Table";

// RETURN BELL
export type ReturnLabConfirmBellProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  filterReturn: IReturnFilter;
};

export type ReturnLabConfirmBellSearchProps = {
  page: number;
  setPage: (page: number) => void;
  setIsLoading: (item: boolean) => void;
  activeSort: { sortField: string; sortOrder: string };
  setReturnLabConfirmBellList: (data: IReturnLabConfirmBell[] | any) => void;
  refreshKey: number;
  filterReturn: IReturnFilter;
  modal: boolean;
};

export type ReturnLabConfirmBellTableProps = {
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
  data: IReturnLabConfirmBell[];
  setModal: (item: boolean) => void;
};

export type ReturnLabConfirmBellTableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type ReturnLabConfirmBellTableBodyProps = {
  header: TableProps[];
  data: IReturnLabConfirmBell[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight: (key: number, data: any) => void;
  setModal: (item: boolean | any) => void;
};
// RETURN BELL

// RETURN
export type ReturnSearchProps = {
  page: number;
  setPage: (page: number) => void;
  setIsLoading: (item: boolean) => void;
  activeSort: { sortField: string; sortOrder: string };
  setReturnList: (data: IReturn[] | any) => void;
  refreshKey: number;
};

export type ReturnTableProps = {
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
  data: IReturn[];
  setClickColumn: (column: string) => void;
};

export type ReturnTableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type ReturnTableBodyProps = {
  header: TableProps[];
  data: IReturn[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  setClickColumn: (column: string) => void;
};

export type ReturnFormProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IReturn;
  setRefreshKey: (item: number | any) => void;
};

export type ReturnRemarkByLabProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IReturn;
  setRefreshKey: (item: number | any) => void;
};
// RETURN
