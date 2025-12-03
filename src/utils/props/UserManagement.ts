import { IUser } from "../../interface/User";
import { TableProps } from "./components/Table";

export type UserManagementSearchProps = {
  page: number;
  setUserData: (data: any) => void;
  setPage: (data: Object) => void;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
  refreshKey: number;
  setCheckFunction: (item: string) => void;
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IUser;
  setRefreshKey: (item: any) => void;
};

export type UserManagementTableProps = {
  header: TableProps[];
  data: IUser[];
  page: number;
  setPage: (data: any) => void;
  getChooseRow?: (data: any) => void;
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  setActiveSort: (data: any) => void;
  isLoading: boolean;
  setOpenModalRow?: (item: boolean) => void;
};

export type UserManagementTableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type UserManagementTableBodyProps = {
  header: TableProps[];
  data: IUser[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight?: (key: number, data: any) => void;
  setOpenModalRow?: (item: boolean) => void;
};

export type UserManagementFormProps = {
  data: IUser;
  setRefreshKey: (item: any) => void;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  checkFunction: string | null;
};
