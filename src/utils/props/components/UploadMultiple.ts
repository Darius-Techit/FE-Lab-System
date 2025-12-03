export interface UploadMultipleProps {
  resetKey?: number;
  label?: string;
  name: string;
  classNameLabel?: string;
  value?: File | any;
  nameFile?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  urlFile?: string;
  multiple?: boolean;
  fileTypes?: string;
}
