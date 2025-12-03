import Select from "react-select";
import { SelectMultipleProps } from "../utils/props/components/SelectedMutiple";

import { useEffect, useState } from "react";

const SelectedMultipleCT09 = ({
  label,
  classNameLabel,
  name,
  options,
  value,
  onChange,
  helperText,
  checkNoAll = true,
  menuPortalTarget,
  menuPosition,
  menuPlacement,
  disabled,
  placeholder
}: SelectMultipleProps) => {
  const [style, setStyle] = useState<any>();
  const handleChange = (newValue: any) => {
    const selectAllOption = newValue.find(
      (option: any) => option.value === "select-all"
    );

    if (selectAllOption) {
      const isSelectAll = !value.includes(selectAllOption);
      const updatedValue = isSelectAll ? options : [];
      const event = {
        target: {
          name: name,
          value: updatedValue,
        },
      } as React.ChangeEvent<HTMLSelectElement>;
      onChange(event);
    } else {
      const event = {
        target: {
          name: name,
          value: newValue,
        },
      } as React.ChangeEvent<HTMLSelectElement>;
      onChange(event);
    }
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
        className={`${classNameLabel} block whitespace-nowrap text-[11px] font-medium`}
      >
        {label}
      </label>
      <Select
        name={name}
        options={options}
        value={value}
        isMulti
        styles={{
          ...style,
          menuPortal: (base) => ({ ...base, zIndex: 99999 }), // ép nổi lên trên modal
        }}
        onChange={handleChange}
        className="w-full"
        menuPortalTarget={menuPortalTarget}
        menuPosition={menuPosition}
        menuPlacement={menuPlacement}
        isDisabled={disabled}
        placeholder={placeholder}
      />
      <div className="text-red-600 text-xs">{helperText}</div>
    </>
  );
};

export default SelectedMultipleCT09;
