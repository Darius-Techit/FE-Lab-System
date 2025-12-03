import { IBIS } from "../interface/NationalMetrologyAccrediationBIS";
import { TableProps } from "./components/Table";

export type BISSearchProps = {
  page: number;
  setPage: (page: number) => void;
  setIsLoading: (item: boolean) => void;
  activeSort: { sortField: string; sortOrder: string };
  setBISList: (data: IBIS[] | any) => void;
  refreshKey?: number;
  setRefreshKey: (item: number | any) => void;
  setCheckFunction: (item: string | null) => void;
  setModal: (item: boolean | any) => void;
  bisDataSingle: IBIS;
};

export type BISTableProps = {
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
  data: IBIS[];
  setClickColumn: (column: string) => void;
  refreshKey?: number;
};

export type BISTableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type BISTableBodyProps = {
  header: TableProps[];
  data: IBIS[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  setClickColumn: (column: string) => void;
};

export type BISFormProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  checkFunction: string | any;
  data: IBIS;
  setRefreshKey: (item: number | any) => void;
};

export type BISAttachmentProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IBIS;
};

export type BISSentMailProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IBIS;
};
