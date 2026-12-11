import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { CustomColorPicker } from "../custom-tags";

const CustomColorPickerField = ({
  name,
  control,
  rules,
  defaultValue = "#3b82f6",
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
      render={({ field, fieldState: { error } }) => (
        <CustomColorPicker {...field} {...rest} error={error?.message} />
      )}
    />
  );
};

export default CustomColorPickerField;
