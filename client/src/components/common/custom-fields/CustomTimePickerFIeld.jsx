import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { CustomTimePicker } from "../custom-tags";

const CustomTimePickerFIeld = ({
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
        <CustomTimePicker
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

export default CustomTimePickerFIeld;
