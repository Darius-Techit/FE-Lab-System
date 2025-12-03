export type CheckBoxProps = {
  label?: string;
  type: string;
  name: string;
  value?: string | number | Date | any;
  helperText?: string | null | any;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  classNameLabel?: string;
  disabled?: boolean;
};
