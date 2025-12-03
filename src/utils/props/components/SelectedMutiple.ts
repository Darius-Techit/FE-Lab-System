import { MenuPlacement, MenuPosition } from "react-select";

export type TypeProps = {
  name: string;
  value: string | number;
};

export type SelectMultipleProps = {
  label?: string;
  options: Array<TypeProps> | any;
  name: string;
  value?: string | number | undefined | any;
  helperText?: string | null | any;
  // onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  onChange?: any;
  classNameLabel?: string;
  menuPortalTarget?: HTMLElement | null | undefined;
  menuPosition?: MenuPosition;
  menuPlacement?: MenuPlacement;
  checkNoAll?: boolean;
  disabled?: boolean;
  placeholder?: string;
};
