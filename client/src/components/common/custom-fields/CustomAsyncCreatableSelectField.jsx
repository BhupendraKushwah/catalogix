import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { CustomAsyncCreatableSelect } from "../custom-tags";

const CustomAsyncCreatableSelectField = ({
  name,
  control,
  rules,
  defaultValue,
  isMulti = false,
  ...rest
}) => {
  const formContext = useFormContext();
  const effectiveControl = control || formContext?.control;

  return (
    <Controller
      name={name}
      control={effectiveControl}
      rules={rules}
      defaultValue={defaultValue ?? (isMulti ? [] : null)}
      render={({
        field: { onChange, value, ref, ...field },
        fieldState: { error },
      }) => (
        <CustomAsyncCreatableSelect
          {...field}
          {...rest}
          ref={ref}
          isMulti={isMulti}
          value={value}
          onChange={(selected) => onChange(selected)}
          error={error?.message}
        />
      )}
    />
  );
};

export default CustomAsyncCreatableSelectField;
