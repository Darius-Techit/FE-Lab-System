export interface CheckBoxProps {
  label?: string;
  name: string;
  value?: string;
  checked?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  helperText?: string;
  classNameLabel?: string;
}

const CheckBox = (props: CheckBoxProps) => {
  const { label, name, value, checked, helperText, onChange, classNameLabel } =
    props;

  return (
    <div className="flex items-center">
      <input
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="appearance-none checked:bg-blue-600 checked:border-transparent w-[20px] h-[20px] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block mr-2 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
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
