import { forwardRef, useId } from "react";
import AsyncSelect from "react-select/async";

const CustomAsyncSelect = forwardRef(
  (
    {
      label,
      name,
      value,
      onChange,
      loadOptions,
      error,
      isMulti = false,
      placeholder = "Select...",
      className = "",
      ...props
    },
    ref,
  ) => {
    const id = name;

    return (
      <div className={`custom-field ${className}`}>
        {label && (
          <label htmlFor={id}>
            {label}
            {props.required && " *"}
          </label>
        )}

        <AsyncSelect
          ref={ref}
          inputId={id}
          name={name}
          value={value}
          onChange={onChange}
          loadOptions={loadOptions}
          isMulti={isMulti}
          placeholder={placeholder}
          classNamePrefix="custom-select"
          styles={selectStyles(error)}
          {...props}
        />

        {error && <p className="error-text">{error}</p>}
      </div>
    );
  },
);

const selectStyles = (error) => ({
  control: (base, state) => ({
    ...base,
    minHeight: 44,
    borderRadius: 8,
    borderColor: error
      ? "var(--error-color)"
      : state.isFocused
        ? "var(--primary-color)"
        : "var(--border-color)",
    boxShadow: "none",
    "&:hover": {
      borderColor: state.isFocused
        ? "var(--primary-color)"
        : "var(--border-color)",
    },
  }),
  menu: (base) => ({ ...base, zIndex: 20 }),
  multiValue: (base) => ({
    ...base,
    borderRadius: 6,
  }),
});

CustomAsyncSelect.displayName = "CustomAsyncSelect";

export default CustomAsyncSelect;
