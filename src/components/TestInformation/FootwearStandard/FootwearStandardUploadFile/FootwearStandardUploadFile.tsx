import React, { useEffect, useRef } from "react";
import { FootwearStandardUploadFileProps } from "../../../../utils/props/FootwearStandard";
import ExcelIcon from "../../../../assets/icons/Excel.png";

const FootwearStandardUploadFile = ({
  label,
  name,
  fileTypes,
  onChange,
  value,
  helperText,
  classNameLabel,
  resetKey,
}: FootwearStandardUploadFileProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }, [resetKey]);

  return (
    <React.Fragment>
      <label className={`${classNameLabel} block text-sm font-medium mb-1`}>
        {label}
      </label>

      <div className="flex flex-col justify-center w-full">
        <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
          {value ? (
            <div>
              <div className="block m-auto">
                {["xls", "xlsx"].includes(
                  value.name.substring(value.name.lastIndexOf(".") + 1)
                ) && (
                  <img
                    src={ExcelIcon}
                    className="block m-auto w-[130px]"
                    alt="Excel-Icon"
                  />
                )}
              </div>
              <div className="text-xs text-center text-gray-500 dark:text-gray-400 mt-5">
                {value.name}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <svg
                className="w-10 h-10 mb-3 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                ></path>
              </svg>
              <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold">Click to upload</span>
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {label}
              </p>
            </div>
          )}

          <input
            ref={inputRef}
            className="hidden"
            name={name}
            type="file"
            accept={fileTypes}
            onChange={onChange}
          />
        </label>

        <div className="text-red-600 text-xs">{helperText}</div>
      </div>
    </React.Fragment>
  );
};

export default FootwearStandardUploadFile;
