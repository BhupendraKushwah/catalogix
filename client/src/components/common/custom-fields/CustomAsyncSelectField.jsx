import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { CustomAsyncSelect } from "../custom-tags";

/**
 * React Hook Form – Async Select (Single / Multi)
 *
 * Example:
 * <CustomAsyncSelectField
 *   name="country"
 *   label="Country"
 *   isMulti={false}
 *   loadOptions={fetchCountries}
 *   rules={{ required: "Please select a country" }}
 * />
 */
const CustomAsyncSelectField = ({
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
        <CustomAsyncSelect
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

export default CustomAsyncSelectField;
