import { IFootwearStandard } from "../interface/FootwearStandard";
import { TableProps } from "./components/Table";

export type FootwearStandardSearchProps = {
  page: number;
  setPage: (page: number) => void;
  setIsLoading: (item: boolean) => void;
  activeSort: { sortField: string; sortOrder: string };
  setFootwearStandardList: (data: IFootwearStandard[] | any) => void;
  refreshKey?: number;
  setRefreshKey: (item: number | any) => void;
  setCheckFunction: (item: string | null) => void;
  setModal: (item: boolean | any) => void;
  footwearStandardDataSingle: IFootwearStandard;
};

export type FootwearStandardTableProps = {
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
  data: IFootwearStandard[];
  setClickColumn: (column: string) => void;
};

export type FootwearStandardTableHeaderProps = {
  header: TableProps[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  handleSorting: (sortField: string, sortOrder: string) => void;
};

export type FootwearStandardTableBodyProps = {
  header: TableProps[];
  data: IFootwearStandard[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  setClickColumn: (column: string) => void;
};

export type FootwearStandardFormProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  checkFunction: string | any;
  data: IFootwearStandard;
  setRefreshKey: (item: number | any) => void;
};

export type FootwearStandardImportExcelProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  setRefreshKey: (item: number | any) => void;
};

export type FootwearStandardUploadFileProps = {
  label?: string;
  name: string;
  fileTypes: string;
  classNameLabel?: string;
  value?: File | any;
  helperText?: string | null | any;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  resetKey?: number;
};

export type FootwearStandardAttachmentProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IFootwearStandard;
};

export type FootwearStandardUpdatedContentProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IFootwearStandard;
  setRefreshKey: (item: number | any) => void;
};

export type FootwearStandardSentEmailProps = {
  modal: boolean;
  setModal: (item: boolean) => void;
  data: IFootwearStandard;
};
