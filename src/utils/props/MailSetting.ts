import { IMailSetting } from "../interface/MailSetting";
import { TableProps } from "./components/Table";

export type MailSettingSearchProps = {
  page: number;
  setMailSettingData: (data: any) => void;
  setPage: (data: Object) => void;
  activeSort: { sortField: string; sortOrder: string };
  setIsLoading: (item: boolean) => void;
  refreshKey: number;
  setCheckFunction: (item: string) => void;
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IMailSetting;
  setRefreshKey: (item: any) => void;
};

export type MailSettingTableProps = {
  header: TableProps[];
  data: IMailSetting[];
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
  refreshKey?: number;
};

export type MailSettingTableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type MailSettingTableBodyProps = {
  header: TableProps[];
  data: IMailSetting[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight?: (key: number, data: any) => void;
  setOpenModalRow?: (item: boolean) => void;
};

export type MailSettingFormProps = {
  data: IMailSetting;
  setRefreshKey: (item: any) => void;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  checkFunction: string | null;
};
