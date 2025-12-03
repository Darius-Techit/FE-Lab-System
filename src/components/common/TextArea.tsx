import { TextAreaProps } from "../../utils/props/components/TextArea";

const TextArea = (props: TextAreaProps) => {
  const {
    label,
    name,
    value,
    helperText,
    onChange,
    classNameLabel,
    rows,
    customClassNameTextArea,
  } = props;

  return (
    <>
      <label
        className={`${classNameLabel} block whitespace-nowrap text-sm font-medium`}
      >
        {label}
      </label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        className={`sm:w-full max-h-[500px] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 ${customClassNameTextArea}`}
        rows={rows}
      ></textarea>
      <div className="text-red-600 text-xs">{helperText}</div>
    </>
  );
};

export default TextArea;
