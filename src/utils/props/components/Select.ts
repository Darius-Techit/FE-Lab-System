export interface TypeProps {
  name: string;
  value: string | number;
}

export interface SelectProps {
  label: string;
  options: Array<TypeProps> | any;
  name: string;
  value?: string | number | undefined;
  helperText?: string | null | any;
  onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  classNameLabel?: string;
  customClassNameSelect?: string;

  showAllSelect?: boolean;
  isShowAllSelect?: boolean;
  readOnly?: boolean;

  whiteSpaceStyle?: string;
}
