import { forwardRef, useId } from "react";

const NumberInput = forwardRef(
  (
    {
      label,
      name,
      value,
      onChange,
      error,
      placeholder,
      className = "",
      ...props
    },
    ref,
  ) => {
    const id = name || useId();

    return (
      <div className={`custom-field ${className}`}>
        {label && (
          <label htmlFor={id}>
            {label}
            {props.required && " *"}
          </label>
        )}

        <input
          ref={ref}
          id={id}
          name={name}
          type="number"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`custom-input ${error ? "error" : ""}`}
          {...props}
        />

        {error && <p className="error-text">{error}</p>}
      </div>
    );
  },
);

NumberInput.displayName = "NumberInput";

export default NumberInput;
