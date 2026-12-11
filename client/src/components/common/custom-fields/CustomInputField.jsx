import { Controller, useFormContext } from "react-hook-form";
import { CustomInput } from "../custom-tags";

/**
 * React Hook Form – Input Field
 * Usage: <CustomInputField name="email" label="Email" rules={{ required: "Required" }} />
 */
const CustomInputField = ({
  name,
  control, // optional if using FormProvider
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
        <CustomInput {...field} {...rest} error={error?.message} />
      )}
    />
  );
};

export default CustomInputField;
