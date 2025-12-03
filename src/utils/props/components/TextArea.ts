export interface TextAreaProps {
  label?: string;
  name: string;
  value?: string | number;
  helperText?: string | null | any;
  onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  classNameLabel?: string;
  rows: number;
  customClassNameTextArea?: string;
}
