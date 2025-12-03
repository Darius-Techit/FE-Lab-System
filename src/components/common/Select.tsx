import { SelectProps } from "../../utils/props/components/Select";

const Select = (props: SelectProps) => {
  const {
    label,
    options,
    name,
    value,
    helperText,
    onChange,
    classNameLabel,
    customClassNameSelect,
    showAllSelect,
    isShowAllSelect,
    readOnly,
    whiteSpaceStyle,
  } = props;

  return (
    <>
      <label
        className={`${classNameLabel} whitespace-nowrap block font-medium`}
      >
        {label}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        disabled={readOnly}
        className={`sm:w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-1.6 cursor-pointer dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 ${
          customClassNameSelect ? customClassNameSelect : "w-full"
        } truncate`}
        style={{
          maxWidth: "100%",
          whiteSpace: whiteSpaceStyle ? `${whiteSpaceStyle}` : "normal",
        }}
      >
        {isShowAllSelect && <option value="">{showAllSelect && "All"}</option>}
        {options?.map((item: any, index: number) => (
          <option value={item.value} key={index} className="block w-full">
            {item.name}
          </option>
        ))}
      </select>
      <div className="text-red-600 text-xs">{helperText}</div>
    </>
  );
};

export default Select;
