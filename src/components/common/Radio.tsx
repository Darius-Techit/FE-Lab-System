import { RadioProps } from "../../utils/props/components/Radio";

const Radio = (props: RadioProps) => {
  const {
    label,
    name,
    value,
    helperText,
    onChange,
    checked,
    classNameLabel,
    classNameCustomRadio,
  } = props;

  return (
    <div className="flex items-center">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className={`${classNameCustomRadio} checked:bg-blue-600 checked:border-transparent w-[20px] h-[20px] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-5xl focus:ring-blue-500 focus:border-blue-500 block mr-2 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
      />
      <label
        className={`${
          classNameLabel ?? "text-xs"
        } block whitespace-nowrap font-medium`}
      >
        {label}
      </label>
      {helperText && <div className="text-red-600 text-xs">{helperText}</div>}
    </div>
  );
};

export default Radio;
