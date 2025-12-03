import { TableProps } from "./components/Table";
import {
  IRegisterBorrowing,
  IRegister,
  IRegisterFilter,
  IRegisterLabConfirmBell,
  IRegisterLabConfirmDestroy,
} from "../interface/SampleBorrowing";

export type RegisterSearchProps = {
  page: number;
  setPage: (page: number) => void;
  setIsLoading: (item: boolean) => void;
  activeSort: { sortField: string; sortOrder: string };
  setRegisterList: (data: IRegister[] | any) => void;
  setTotalRegisterList: (data: IRegister[] | any) => void;
  refreshKey: number;
  setFormType: (item: string) => void;
  setfilterRegisterList: (filter: IRegisterFilter) => void;
};

export type RegisterLabConfirmBellProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  filterRegister: IRegisterFilter;
};

export type RegisterLabConfirmBellSearchProps = {
  page: number;
  setPage: (page: number) => void;
  setIsLoading: (item: boolean) => void;
  activeSort: { sortField: string; sortOrder: string };
  setRegisterLabConfirmBellList: (
    data: IRegisterLabConfirmBell[] | any
  ) => void;
  refreshKey: number;
  filterRegister: IRegisterFilter;
  modal: boolean;
};

export type RegisterLabConfirmBellTableProps = {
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
  data: IRegisterLabConfirmBell[];
  setModal: (item: boolean) => void;
};

export type RegisterLabConfirmBellTableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type RegisterLabConfirmBellTableBodyProps = {
  header: TableProps[];
  data: IRegisterLabConfirmBell[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight: (key: number, data: any) => void;
  setModal: (item: boolean | any) => void;
};

export type RegisterTableProps = {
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
  data: IRegister[];
  total: IRegister[];
  setModal: (item: boolean) => void;
};

export type RegisterTableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type RegisterTableBodyProps = {
  header: TableProps[];
  data: IRegister[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight: (key: number, data: any) => void;
  setModal: (item: boolean | any) => void;
};

export type RegisterTableFooterProps = {
  header: TableProps[];
  total: IRegister[] | any;
};

export type RegisterFormProps = {
  data: IRegister | any;
  modal: boolean;
  setModal: (item: boolean) => void;
  setRefreshKey: (item: number | any) => void;
};

export type RegisterBorrowSearchProps = {
  registerListDataSingle: IRegister | any;
  setCheckFunction: (item: string | null) => void;
  setModal: (item: boolean | any) => void;
  setRegisterBorrowList: (data: IRegisterBorrowing[] | any) => void;
  page: number;
  setPage: (data: any) => void;
  activeSort: { sortField: string; sortOrder: string };
  filterRegisterList: IRegisterFilter;
  setIsLoading: (item: boolean) => void;
  refreshKey: number;
  setRefreshKey: (item: number | any) => void;
  registerBorrowListDataSingle: IRegisterBorrowing | any;
};

export type RegisterBorrowFormProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  registerListData: IRegister | any;
  checkFunction: string | null;
  formType: string;
  setRefreshKey: (item: number | any) => void;
  registerBorrowListDataSingle: IRegisterBorrowing | any;
};

export type RegisterLabConfirmDestroyProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
};

export type RegisterLabConfirmDestroySearchProps = {
  page: number;
  setPage: (page: number) => void;
  setIsLoading: (item: boolean) => void;
  activeSort: { sortField: string; sortOrder: string };
  setRegisterLabConfirmDestroyList: (
    data: IRegisterLabConfirmDestroy[] | any
  ) => void;
  refreshKey: number;
  setRefreshKey: (item: boolean | any) => void;
  modal: boolean;
};

export type RegisterLabConfirmDestroyTableProps = {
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
  data: IRegisterLabConfirmDestroy[];
};

export type RegisterLabConfirmDestroyTableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type RegisterLabConfirmDestroyTableBodyProps = {
  header: TableProps[];
  data: IRegisterLabConfirmDestroy[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
};
