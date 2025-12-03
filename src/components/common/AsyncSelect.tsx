import Select from "react-select";
export interface TypeProps {
  label: string;
  value: string | number;
}

type SelectProps = {
  label: string;
  options: Array<TypeProps>;
  searchValue: (item: string) => void;
  name: string;
  value?: string | number | undefined | any;
  helperText?: string | null | any;
  onChange?: any;
  classNameLabel?: string;
};

const AsyncSelect = ({
  label,
  options,
  searchValue,
  name,
  value,
  helperText,
  onChange,
  classNameLabel,
}: SelectProps) => {
  const handleChange = (newValue: any) => {
    const event = {
      target: {
        name: name,
        value: newValue,
      },
    } as React.ChangeEvent<HTMLSelectElement>;

    onChange(event);
  };
  return (
    <>
      <label
        className={`${classNameLabel} whitespace-nowrap block text-sm font-medium`}
      >
        {label}
      </label>
      <Select
        name={name}
        onInputChange={searchValue}
        options={options}
        value={value}
        onChange={handleChange}
        isClearable
        isSearchable
        placeholder="Search..."
      />
      <div className="text-red-600 text-xs">{helperText}</div>
    </>
  );
};

export default AsyncSelect;
