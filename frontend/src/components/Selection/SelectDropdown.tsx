import Select, { StylesConfig } from "react-select";

import { Option } from "../../types/ComponentTypes";

interface SelectDropdownProps {
    options: Option[];
    value: Option | null;
    setValue: (value: Option | null) => void;
    isSearchable: boolean;
}

const darkroomSelectStyles: StylesConfig<Option, false> = {
    control: (base, state) => ({
        ...base,
        backgroundColor: "#25211E",
        borderColor: state.isFocused ? "#E05A47" : "#302B26",
        boxShadow: "none",
        borderRadius: "10px",
        minHeight: "40px",
        fontSize: "0.875rem",
        color: "#F3EDE4",
        cursor: "pointer",
        "&:hover": {
            borderColor: state.isFocused ? "#E05A47" : "#463F38",
        },
    }),
    menu: (base) => ({
        ...base,
        backgroundColor: "#1C1917",
        border: "1px solid #302B26",
        borderRadius: "10px",
        boxShadow: "0 14px 36px rgba(0, 0, 0, 0.65)",
        overflow: "hidden",
        zIndex: 50,
    }),
    menuList: (base) => ({
        ...base,
        padding: "4px",
    }),
    option: (base, state) => ({
        ...base,
        backgroundColor: state.isSelected
            ? "rgba(224, 90, 71, 0.18)"
            : state.isFocused
            ? "#2A2521"
            : "transparent",
        color: state.isSelected ? "#E05A47" : "#F3EDE4",
        borderRadius: "6px",
        fontSize: "0.875rem",
        cursor: "pointer",
    }),
    singleValue: (base) => ({
        ...base,
        color: "#F3EDE4",
    }),
    placeholder: (base) => ({
        ...base,
        color: "#786E64",
    }),
    indicatorSeparator: (base) => ({
        ...base,
        backgroundColor: "#302B26",
    }),
    dropdownIndicator: (base, state) => ({
        ...base,
        color: state.isFocused ? "#E05A47" : "#786E64",
        "&:hover": {
            color: "#F3EDE4",
        },
    }),
    input: (base) => ({
        ...base,
        color: "#F3EDE4",
    }),
};

const SelectDropdown = ({
    options,
    value,
    setValue,
    isSearchable,
}: SelectDropdownProps) => {
    return (
        <div>
            <Select
                options={options}
                value={value}
                onChange={(selectedOption) => setValue(selectedOption)}
                isSearchable={isSearchable}
                styles={darkroomSelectStyles}
            />
        </div>
    );
};

export default SelectDropdown;
