import { forwardRef, useId, useState } from "react";

const ColorPicker = forwardRef(
  (
    {
      label,
      name,
      value = "#3b82f6",
      onChange,
      error,
      showHexInput = true,
      className = "",
      ...props
    },
    ref,
  ) => {
    const id = name || useId();
    const [color, setColor] = useState(value);

    const handleChange = (newColor) => {
      setColor(newColor);
      onChange?.({ target: { name, value: newColor } });
    };

    return (
      <div className={`custom-field ${className}`}>
        {label && (
          <label htmlFor={id}>
            {label}
            {props.required && " *"}
          </label>
        )}

        <div className="color-picker-wrapper">
          <input
            ref={ref}
            id={id}
            name={name}
            type="color"
            value={color}
            onChange={(e) => handleChange(e.target.value)}
            className="native-color-input"
            {...props}
          />

          {showHexInput && (
            <input
              type="text"
              value={color}
              onChange={(e) => handleChange(e.target.value)}
              className={`custom-input ${error ? "error" : ""}`}
              placeholder="#000000"
              maxLength={7}
            />
          )}
        </div>

        {error && <p className="error-text">{error}</p>}
      </div>
    );
  },
);

ColorPicker.displayName = "ColorPicker";

export default ColorPicker;
