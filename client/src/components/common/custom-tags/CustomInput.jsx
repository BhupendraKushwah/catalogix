import { forwardRef, useId, useState } from "react";

const InputField = forwardRef(
  (
    {
      label,
      name,
      type = "text",
      error,
      startIcon,
      endIcon,
      className = "",
      required,
      ...props
    },
    ref,
  ) => {
    const [show, setShow] = useState(false);
    const autoId = useId();
    const id = name || autoId;
    const errorId = `${id}-error`;

    const isPassword = type === "password";
    const hasStartIcon = Boolean(startIcon);
    const hasEndIcon = isPassword || Boolean(endIcon);

    const inputClassName = [
      "w-full rounded-xl border bg-surface px-3.5 py-3 text-sm text-text-primary outline-none transition",
      "placeholder:text-text-muted/70",
      "focus:border-[var(--color-focus)] focus:ring-[3px] focus:ring-[var(--color-focus)]/20",
      error ? "border-[var(--color-unavailable)] error" : "border-field",
      hasStartIcon ? "has-start-icon" : "",
      hasEndIcon ? "has-end-icon" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={`custom-field ${className}`}>
        {/* Label row: error isi line me, isliye layout shift nahi hota */}
        {(label || error) && (
          <div className="mb-1.5 flex min-h-[1.25rem] items-baseline justify-between gap-3">
            {label ? (
              <label htmlFor={id} className="shrink-0">
                {label}
                {required && " *"}
              </label>
            ) : (
              <span />
            )}

            {error && (
              <p
                id={errorId}
                role="alert"
                title={error}
                className="min-w-0 truncate text-right text-xs font-medium text-[var(--color-unavailable)]"
              >
                {error}
              </p>
            )}
          </div>
        )}

        <div className="custom-input-wrapper">
          {startIcon && (
            <span className="input-icon start-icon">{startIcon}</span>
          )}

          <input
            {...props}
            ref={ref}
            id={id}
            name={name}
            required={required}
            type={isPassword && show ? "text" : type}
            className={inputClassName}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
          />

          {isPassword ? (
            <button
              type="button"
              className="input-icon end-icon pointer-events-auto"
              onClick={() => setShow((p) => !p)}
              aria-label={show ? "Hide password" : "Show password"}
              aria-pressed={show}
            >
              <i className={show ? "ph ph-eye-closed" : "ph ph-eye"} />
            </button>
          ) : (
            endIcon && <span className="input-icon end-icon">{endIcon}</span>
          )}
        </div>
      </div>
    );
  },
);

InputField.displayName = "InputField";
export default InputField;
