import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { CustomDateTimePicker } from "../custom-tags";

const CustomDateTimePickerField = ({
  name,
  control,
  rules,
  defaultValue = null,
  ...rest
}) => {
  const formContext = useFormContext();
  const effectiveControl = control || formContext?.control;

  return (
    <Controller
      name={name}
      control={effectiveControl}
      rules={rules}
      defaultValue={defaultValue}
      render={({
        field: { onChange, value, ref, ...field },
        fieldState: { error },
      }) => (
        <CustomDateTimePicker
          {...field}
          {...rest}
          ref={ref}
          value={value}
          onChange={(date) => onChange(date)}
          error={error?.message}
        />
      )}
    />
  );
};

export default CustomDateTimePickerField;
