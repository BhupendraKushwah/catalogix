import { forwardRef, useId } from "react";

const TextArea = forwardRef(
  (
    {
      label,
      name,
      value,
      onChange,
      error,
      placeholder,
      rows = 4,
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

        <textarea
          ref={ref}
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={rows}
          className={`custom-textarea ${error ? "error" : ""}`}
          {...props}
        />

        {error && <p className="error-text">{error}</p>}
      </div>
    );
  },
);

TextArea.displayName = "TextArea";

export default TextArea;
