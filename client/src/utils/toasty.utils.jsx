import toast from "react-hot-toast";

const defaultOptions = {
  duration: 3000,
  position: "bottom-right",
  className:
    "!rounded-xl !border !border-rose-border !bg-surface !px-4 !py-3 !text-sm !font-medium !text-text-primary !shadow-lg",
};

const createOptions = (options = {}, extraClass = "") => ({
  ...defaultOptions,
  ...options,
  className: `${defaultOptions.className} ${extraClass} ${options.className || ""}`,
});

const toasty = {
  success: (message, options = {}) =>
    toast.success(message, createOptions(options, "!border-available/30")),

  error: (message, options = {}) =>
    toast.error(
      message,
      createOptions({ duration: 4000, ...options }, "!border-unavailable/30"),
    ),

  loading: (message, options = {}) =>
    toast.loading(message, {
      ...defaultOptions,
      duration: Infinity,
      ...options,
    }),

  info: (message, options = {}) =>
    toast(message, {
      ...defaultOptions,
      ...options,
      icon: options.icon || <i className="ph ph-info text-xl text-focus" />,
    }),

  warning: (message, options = {}) =>
    toast(message, createOptions(options, "!border-accent/30")),

  custom: (message, options = {}) =>
    toast(message, {
      ...defaultOptions,
      ...options,
    }),

  promise: (promise, messages, options = {}) =>
    toast.promise(
      promise,
      {
        loading: messages?.loading || "Loading...",
        success: messages?.success || "Success!",
        error: messages?.error || "Something went wrong",
      },
      {
        ...defaultOptions,
        ...options,
      },
    ),

  dismiss: (toastId) => toast.dismiss(toastId),
  dismissAll: () => toast.dismiss(),
};

export default toasty;
