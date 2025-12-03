import { CheckBoxProps } from "../../utils/props/components/CheckBox";
import { useEffect, useState } from "react";

const CheckBox = (props: CheckBoxProps) => {
  const { label, name, value, helperText, onChange, classNameLabel, disabled } =
    props;
  const [checked, setChecked] = useState(value);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(e.target.checked);
    if (onChange) {
      onChange(e); // Call the external onChange if provided
    }
  };

  useEffect(() => {
    setChecked(value);
  }, [value]);

  return (
    <div className="flex items-center">
      <input
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        onChange={handleChange}
        className="appearance-none checked:bg-blue-600 checked:border-transparent w-[20px] h-[20px] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block mr-2 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        disabled={disabled}
      />
      <label
        className={`${
          classNameLabel ? classNameLabel : "text-xs"
        } block whitespace-nowrap font-medium`}
      >
        {label}
      </label>
      {helperText && <div className="text-red-600 text-xs">{helperText}</div>}
    </div>
  );
};

export default CheckBox;
