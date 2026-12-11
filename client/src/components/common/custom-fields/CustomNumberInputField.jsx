import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { CustomNumberInput } from "../custom-tags";

const CustomNumberInputField = ({
  name,
  control,
  rules,
  defaultValue,
  ...rest
}) => {
  const formContext = useFormContext();
  const effectiveControl = control || formContext?.control;

  return (
    <Controller
      name={name}
      control={effectiveControl}
      rules={rules}
      defaultValue={defaultValue ?? ""}
      render={({ field, fieldState: { error } }) => (
        <CustomNumberInput {...field} {...rest} error={error?.message} />
      )}
    />
  );
};

export default CustomNumberInputField;
