import { useEffect, useState } from "react";
import Select from "react-select";
// import storage from "../utils/config/localStorage";
// import { useTheme } from "../utils/theme/theme-provider";

import { MenuPlacement, MenuPosition } from "react-select";

export interface TypeProps {
  label: string;
  value: string | number;
}

export interface SelectProps {
  label: string;
  name: string;
  options: Array<TypeProps>;
  value?: string | number | undefined | any;
  helperText?: string | null | any;
  onChange?: any;
  classNameLabel?: string;
  menuPortalTarget?: HTMLElement | null | undefined;
  menuPosition?: MenuPosition;
  menuPlacement?: MenuPlacement;
}

const SelectedSearch = ({
  label,
  name,
  options,
  classNameLabel,
  value,
  onChange,
  helperText,
  menuPortalTarget,
  menuPosition,
  menuPlacement,
}: SelectProps) => {
  //   const { theme } = useTheme();
  const [style, setStyle] = useState<any>();

  const handleChange = (newValue: any) => {
    // console.log(newValue);
    const event = {
      target: {
        name: name,
        value: newValue,
      },
    } as React.ChangeEvent<HTMLSelectElement>;

    onChange(event);
  };

  useEffect(() => {
    const customStyles = {
      control: (provided: any) => ({
        ...provided,
        color: "white",
        padding: "2px",
        borderRadius: "0.5rem",
      }),
      placeholder: (provided: any) => {
        return {
          ...provided,
        };
      },
      multiValue: (provided: any) => ({
        ...provided,
        backgroundColor: "gray",
      }),
      multiValueLabel: (provided: any) => ({
        ...provided,
        color: "white",
      }),
      multiValueRemove: (provided: any) => ({
        ...provided,
        color: "white",
        "&:hover": {
          backgroundColor: "red",
          color: "white",
        },
      }),
      option: (provided: any) => ({
        ...provided,
        cursor: "pointer",
      }),
      menu: (provided: any) => ({
        ...provided,
        zIndex: 100,
      }),
      menuList: (provided: any) => ({
        ...provided,
        maxHeight: 500,
        overflowY: "auto",
        zIndex: 100,
      }),
      singleValue: (provided: any) => ({
        ...provided,
      }),
      menuPortal: (base: any) => ({ ...base, zIndex: 9999 }),
    };

    setStyle(customStyles);
  }, []);
  return (
    <>
      <label
        className={`${classNameLabel} whitespace-nowrap block text-sm font-medium`}
      >
        {label}
      </label>
      <Select
        name={name}
        styles={style}
        options={options}
        value={value}
        onChange={handleChange}
        className="w-full"
        isClearable
        menuPortalTarget={menuPortalTarget}
        menuPosition={menuPosition}
        menuPlacement={menuPlacement}
      />
      <div className="text-red-600 text-xs">{helperText}</div>
    </>
  );
};

export default SelectedSearch;
