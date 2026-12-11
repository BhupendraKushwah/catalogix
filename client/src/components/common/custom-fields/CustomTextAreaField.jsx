import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { CustomTextArea } from "../custom-tags";

const CustomTextAreaField = ({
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
        <CustomTextArea {...field} {...rest} error={error?.message} />
      )}
    />
  );
};

export default CustomTextAreaField;
