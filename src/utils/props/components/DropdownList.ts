import { ReactNode } from "react";

export type DropdownListProps = {
  icon?: ReactNode;
  displayText: string;
  onClick?: () => void;
  state: string;
  checkUpdate?: boolean;
};
