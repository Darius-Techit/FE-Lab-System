import { IAnnouncementFromCustomer } from "../interface/AnnouncementFromCustomer";
import { TableProps } from "./components/Table";

export type AnnouncementFromCustomerSearchProps = {
  page: number;
  setPage: (page: number) => void;
  setIsLoading: (item: boolean) => void;
  activeSort: { sortField: string; sortOrder: string };
  setAnnouncementFromCustomerList: (
    data: IAnnouncementFromCustomer[] | any
  ) => void;
  refreshKey?: number;
  setRefreshKey: (item: number | any) => void;
  setCheckFunction: (item: string | null) => void;
  setModal: (item: boolean | any) => void;
  announcementFromCustomerDataSingle: IAnnouncementFromCustomer;
};

export type AnnouncementFromCustomerTableProps = {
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
  data: IAnnouncementFromCustomer[];
  setClickColumn: (column: string) => void;
};

export type AnnouncementFromCustomerTableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type AnnouncementFromCustomerTableBodyProps = {
  header: TableProps[];
  data: IAnnouncementFromCustomer[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  setClickColumn: (column: string) => void;
};

export type AnnouncementFromCustomerFormProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  checkFunction: string | any;
  data: IAnnouncementFromCustomer;
  setRefreshKey: (item: number | any) => void;
};

export type AnnouncementFromCustomerAttachmentProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IAnnouncementFromCustomer;
};

export type AnnouncementFromCustomerSentMailProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IAnnouncementFromCustomer;
};
