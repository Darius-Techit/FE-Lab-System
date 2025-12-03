import { IAlignmentWithCustomer } from "../interface/AlignmentWithCustomer";
import { TableProps } from "./components/Table";

export type AlignmentWithCustomerSearchProps = {
  page: number;
  setPage: (page: number) => void;
  setIsLoading: (item: boolean) => void;
  activeSort: { sortField: string; sortOrder: string };
  setAlignmentWithCustomerList: (data: IAlignmentWithCustomer[] | any) => void;
  refreshKey?: number;
  setRefreshKey: (item: number | any) => void;
  setCheckFunction: (item: string | null) => void;
  setModal: (item: boolean | any) => void;
  alignmentWithCustomerDataSingle: IAlignmentWithCustomer;
};

export type AlignmentWithCustomerTableProps = {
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
  data: IAlignmentWithCustomer[];
  setClickColumn: (column: string) => void;
};

export type AlignmentWithCustomerTableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type AlignmentWithCustomerTableBodyProps = {
  header: TableProps[];
  data: IAlignmentWithCustomer[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  setClickColumn: (column: string) => void;
};

export type AlignmentWithCustomerFormProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  checkFunction: string | any;
  data: IAlignmentWithCustomer;
  setRefreshKey: (item: number | any) => void;
};

export type AlignmentWithCustomerAttachmentProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IAlignmentWithCustomer;
};

export type AlignmentWithCustomerSentMailProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IAlignmentWithCustomer;
};
