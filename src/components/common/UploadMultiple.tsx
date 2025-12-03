import { useEffect, useRef } from "react";
import { UploadMultipleProps } from "../../utils/props/components/UploadMultiple";

const UploadMultiple = (props: UploadMultipleProps) => {
  const {
    label,
    name,
    fileTypes,
    onChange,
    classNameLabel,
    multiple,
    resetKey,
  } = props;
  const inputRef = useRef<HTMLInputElement | any>(null);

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
        multiple={multiple}
      />
    </>
  );
};

export default UploadMultiple;
