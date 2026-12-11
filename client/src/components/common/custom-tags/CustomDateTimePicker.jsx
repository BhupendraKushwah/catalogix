import { forwardRef, useId } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


const DateTimePicker = forwardRef(
  (
    {
      label,
      name,
      value,
      onChange,
      error,
      placeholder = "Select date",
      showTimeSelect = false,
      showTimeSelectOnly = false,
      className = "",
      dateFormat = "dd/MM/yyyy HH:mm",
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

        <DatePicker
          ref={ref}
          id={id}
          name={name}
          selected={value}
          onChange={onChange}
          placeholderText={placeholder}
          showTimeSelect={showTimeSelect}
          showTimeSelectOnly={showTimeSelectOnly}
          dateFormat={dateFormat}
          className={`custom-input ${error ? "error" : ""}`}
          calendarClassName="custom-calendar"
          autoComplete="off"
          {...props}
        />

        {error && <p className="error-text">{error}</p>}
      </div>
    );
  },
);

DateTimePicker.displayName = "DateTimePicker";

export default DateTimePicker;
