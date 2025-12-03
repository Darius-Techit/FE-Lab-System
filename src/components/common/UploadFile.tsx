import { useState, useEffect, useRef } from "react";
import { UploadFileProps } from "../../utils/props/components/UploadFile";

const UploadFile = (props: UploadFileProps) => {
  const fileTypes = " .pdf,.jpg,.jpeg,.png";
  const {
    label,
    name,
    onChange,
    value,
    nameFile,
    helperText,
    classNameLabel,
    resetKey,
    urlFile,
  } = props;
  const [isFile, setIsFile] = useState<any>();
  const inputRef = useRef<HTMLInputElement>(null);

  const getFileName = async (value: string) => {
    setIsFile(`${import.meta.env.VITE_URLS}${urlFile}${value}`);
  };

  useEffect(() => {
    if (typeof value === "string" && value) {
      getFileName(value);
    }
  }, [value]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }, [resetKey]);

  return (
    <>
      <label className={`${classNameLabel} block font-medium`}>{label}</label>
      <input
        ref={inputRef}
        className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400"
        name={name}
        type="file"
        accept={fileTypes}
        onChange={onChange}
      />

      {value instanceof File && (
        <a
          href={URL.createObjectURL(value)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="mt-2 text-[10px] text-gray-600 dark:text-gray-400">
            Selected File <br />
            <span className="font-medium">{value.name}</span>
          </p>
        </a>
      )}

      {typeof value === "string" && (
        <a href={isFile} target="_blank" rel="noopener noreferrer">
          <p className="mt-2 text-[10px] text-gray-600 dark:text-gray-400">
            Selected File
            <br />
            <span className="font-medium">{nameFile}</span>
          </p>
        </a>
      )}

      <div className="text-red-600 text-xs">{helperText}</div>
    </>
  );
};

export default UploadFile;
