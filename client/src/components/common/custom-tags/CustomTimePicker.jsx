import React, { forwardRef } from "react";
import DateTimePicker from "./CustomDateTimePicker";

/**
 * Custom Time Picker
 * Thin wrapper around DateTimePicker with showTimeSelectOnly
 */
const TimePicker = forwardRef((props, ref) => {
  return (
    <DateTimePicker
      ref={ref}
      showTimeSelect={true}
      showTimeSelectOnly={true}
      dateFormat="HH:mm"
      timeFormat="HH:mm"
      placeholder="Select time"
      {...props}
    />
  );
});

TimePicker.displayName = "TimePicker";

export default TimePicker;
