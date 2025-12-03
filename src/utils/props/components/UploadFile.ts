export interface UploadFileProps {
  resetKey?: number;
  label?: string;
  name: string;
  classNameLabel?: string;
  value?: File | any;
  nameFile?: string;
  helperText?: string | null | any;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  urlFile?: string;
}
