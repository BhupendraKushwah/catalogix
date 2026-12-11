import toast from "react-hot-toast";

const defaultOptions = {
  duration: 3000,
  position: "bottom-right",
  className:
    "!rounded-xl !border !border-rose-border !bg-surface !px-4 !py-3 !text-sm !font-medium !text-text-primary !shadow-lg",
};

const toasty = {
  success: (message, options = {}) => {
    return toast.success(message, {
      ...defaultOptions,
      duration: 3000,
      ...options,
      className: `${defaultOptions.className} !border-available/30 ${options.className || ""}`,
    });
  },

  error: (message, options = {}) => {
    return toast.error(message, {
      ...defaultOptions,
      duration: 4000,
      ...options,
      className: `${defaultOptions.className} !border-unavailable/30 ${options.className || ""}`,
    });
  },

  loading: (message, options = {}) => {
    return toast.loading(message, {
      ...defaultOptions,
      duration: Infinity,
      ...options,
    });
  },

  info: (message, options = {}) => {
    return toast(message, {
      ...defaultOptions,
      icon: <i className="ph ph-info text-xl text-focus" />,
      ...options,
    });
  },

  warning: (message, options = {}) => {
    return toast(message, {
      ...defaultOptions,
      icon: <i className="ph ph-warning text-xl text-accent" />,
      ...options,
      className: `${defaultOptions.className} !border-accent/30 ${options.className || ""}`,
    });
  },

  custom: (message, options = {}) => {
    return toast(message, {
      ...defaultOptions,
      ...options,
    });
  },

  promise: (promise, messages, options = {}) => {
    return toast.promise(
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
    );
  },

  dismiss: (toastId) => toast.dismiss(toastId),

  dismissAll: () => toast.dismiss(),
};

export default toasty;
