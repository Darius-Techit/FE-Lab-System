import Select from "react-select";
import { SelectMultipleProps } from "../../utils/props/components/SelectedMutiple";
import storage from "../../utils/config/localStorage";
import { useEffect, useState } from "react";

const SelectedMultiple = ({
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
        backgroundColor: disabled
          ? "#e7e7e7"
          : storage.get("vite-ui-theme") === "dark"
          ? "#1a2035"
          : "#f9fafb",
        color: "white",
        padding: "2px",
        borderRadius: "0.5rem",
        border:
          storage.get("vite-ui-theme") === "dark"
            ? "#1a2035"
            : "1px solid #c5c5c5",
      }),
      placeholder: (provided: any) => {
        return {
          ...provided,
          color: storage.get("vite-ui-theme") === "dark" ? "#fff" : "#1a2035",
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
      option: (provided: any, state: any) => ({
        ...provided,
        backgroundColor: state.isSelected
          ? "blue"
          : state.isFocused
          ? "#3f83f8"
          : storage.get("vite-ui-theme") === "dark"
          ? "#1a2035"
          : "#fff",
        color: state.isSelected
          ? "white"
          : storage.get("vite-ui-theme") === "dark"
          ? "white"
          : "#000",
        cursor: "pointer",
      }),
      menu: (provided: any) => ({
        ...provided,
        backgroundColor:
          storage.get("vite-ui-theme") === "dark" ? "#1a2035" : "#fff",
        zIndex: 9999,
      }),
      menuList: (provided: any) => ({
        ...provided,
        maxHeight: 200,
        overflowY: "auto",
      }),
    };

    setStyle(customStyles);
  }, [disabled]);

  // Tạo danh sách tùy chọn đã được chỉnh sửa bao gồm "Chọn Tất Cả"
  let modifiedOptions = [...options];

  if (checkNoAll) {
    modifiedOptions = [{ label: "All", value: "select-all" }, ...options];
  }

  return (
    <>
      <label
        className={`${classNameLabel} block whitespace-nowrap text-[11px] font-medium`}
      >
        {label}
      </label>
      <Select
        name={name}
        options={modifiedOptions}
        value={value}
        isMulti
        styles={style}
        onChange={handleChange}
        className="w-full"
        menuPortalTarget={menuPortalTarget}
        menuPosition={menuPosition}
        menuPlacement={menuPlacement}
        isDisabled={disabled}
      />
      <div className="text-red-600 text-xs">{helperText}</div>
    </>
  );
};

export default SelectedMultiple;
