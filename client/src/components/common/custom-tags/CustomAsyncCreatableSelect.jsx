import { forwardRef } from "react";
import AsyncCreatableSelect from "react-select/async-creatable";

const CustomAsyncCreatableSelect = forwardRef(
  (
    {
      label,
      name,
      value,
      onChange,
      loadOptions,
      error,
      isMulti = false,
      placeholder = "Select or create...",
      onCreateOption,
      className = "",
      ...props
    },
    ref,
  ) => {
    const id = name;

    return (
      <div className={`custom-field ${className}`.trim()}>
        {label && (
          <label htmlFor={id}>
            {label}
            {props.required && <span> *</span>}
          </label>
        )}

        <AsyncCreatableSelect
          ref={ref}
          inputId={id}
          name={name}
          value={value}
          onChange={onChange}
          loadOptions={loadOptions}
          isMulti={isMulti}
          placeholder={placeholder}
          onCreateOption={onCreateOption}
          classNamePrefix="custom-select"
          className={error ? "custom-select--error" : ""}
          styles={selectStyles(!!error)}
          {...props}
        />

        {error && <p className="error-text">{error}</p>}
      </div>
    );
  },
);

/**
 * Inline styles for react-select
 * Uses brand colors: secondary #C85A32, grays, danger
 */
const selectStyles = (hasError) => ({
  control: (base, state) => ({
    ...base,
    minHeight: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: hasError ? "#ef4444" : state.isFocused ? "#c85a32" : "#e2e8f0",
    backgroundColor: state.isDisabled ? "#f1f5f9" : "#ffffff",
    boxShadow: state.isFocused
      ? hasError
        ? "0 0 0 3px rgba(239, 68, 68, 0.15)"
        : "0 0 0 3px rgba(200, 90, 50, 0.15)"
      : "none",
    cursor: state.isDisabled ? "not-allowed" : "pointer",
    transition: "border-color 150ms ease, box-shadow 150ms ease",
    "&:hover": {
      borderColor: hasError
        ? "#ef4444"
        : state.isFocused
          ? "#c85a32"
          : "#cbd5e1",
    },
  }),

  valueContainer: (base) => ({
    ...base,
    padding: "0 12px",
    gap: 4,
  }),

  input: (base) => ({
    ...base,
    margin: 0,
    padding: 0,
    fontSize: 14,
    color: "#0f172a",
  }),

  placeholder: (base) => ({
    ...base,
    fontSize: 14,
    color: "#94a3b8",
    fontWeight: 400,
  }),

  singleValue: (base) => ({
    ...base,
    fontSize: 14,
    color: "#0f172a",
    fontWeight: 400,
  }),

  multiValue: (base) => ({
    ...base,
    backgroundColor: "#f7f5f0",
    borderRadius: 6,
    border: "1px solid #e2e8f0",
  }),

  multiValueLabel: (base) => ({
    ...base,
    fontSize: 13,
    color: "#1e2229",
    padding: "2px 6px",
    fontWeight: 500,
  }),

  multiValueRemove: (base) => ({
    ...base,
    color: "#7e8691",
    borderRadius: "0 6px 6px 0",
    "&:hover": {
      backgroundColor: "#c85a32",
      color: "#ffffff",
    },
  }),

  indicatorsContainer: (base) => ({
    ...base,
    paddingRight: 4,
  }),

  dropdownIndicator: (base, state) => ({
    ...base,
    color: state.isFocused ? "#c85a32" : "#94a3b8",
    padding: 8,
    transition: "color 150ms ease",
    "&:hover": {
      color: "#c85a32",
    },
  }),

  clearIndicator: (base) => ({
    ...base,
    color: "#94a3b8",
    padding: 8,
    "&:hover": {
      color: "#ef4444",
    },
  }),

  indicatorSeparator: () => ({
    display: "none",
  }),

  menu: (base) => ({
    ...base,
    zIndex: 30,
    borderRadius: 8,
    border: "1px solid #e2e8f0",
    boxShadow:
      "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    overflow: "hidden",
    marginTop: 4,
  }),

  menuList: (base) => ({
    ...base,
    padding: 4,
    maxHeight: 240,
  }),

  option: (base, state) => ({
    ...base,
    fontSize: 14,
    borderRadius: 6,
    padding: "10px 12px",
    cursor: "pointer",
    backgroundColor: state.isSelected
      ? "#c85a32"
      : state.isFocused
        ? "#f7f5f0"
        : "transparent",
    color: state.isSelected ? "#ffffff" : "#1e2229",
    fontWeight: state.isSelected ? 500 : 400,
    "&:active": {
      backgroundColor: state.isSelected ? "#a34622" : "#ebe8e1",
    },
  }),

  noOptionsMessage: (base) => ({
    ...base,
    fontSize: 14,
    color: "#94a3b8",
    padding: "12px",
  }),

  loadingMessage: (base) => ({
    ...base,
    fontSize: 14,
    color: "#94a3b8",
    padding: "12px",
  }),

  createOptionPosition: "first",
});

CustomAsyncCreatableSelect.displayName = "CustomAsyncCreatableSelect";

export default CustomAsyncCreatableSelect;
