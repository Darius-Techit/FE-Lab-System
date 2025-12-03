import { ReactNode } from "react";

export interface ISidebarItem {
  label: string;
  state?: string;
  icon?: ReactNode; // Made icon optional
  subItems?: ISidebarItem[]; // Made subItems optional
  isReload?: boolean;
  path?: string;
  checkPermission?: boolean;
  permission?: IPermission[];
}

export interface IPermission {
  permissionID: string;
  name: string;
}

export interface ISidebarChild {
  label: string;
  state?: string;
  icon?: ReactNode; // Made icon optional
  subItems?: ISidebarItem[]; // Made subItems optional
  isReload?: boolean;
  path?: string;
  checkPermission?: boolean;
  permission?: IPermission[];
}

export interface ISidebar {
  name: string;
  checkPermission: boolean;
  permission?: IPermission[];
  moduleChild: ISidebarChild[];
}
