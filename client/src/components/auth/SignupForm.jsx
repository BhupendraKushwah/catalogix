import { lazy, useState } from "react";
import { useForm } from "react-hook-form";
import CustomInputField from "@/components/common/custom-fields/CustomInputField";
import toasty from "@/utils/toasty.utils";
import { Link, useNavigate } from "react-router-dom";
import axios from "@/services/api/axios";
const OtpModal = lazy(() => import("./OtpModal"));

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobileRegex = /^[6-9]\d{9}$/;

const inputRules = {
  ownerName: {
    required: "Owner name is required.",
    minLength: {
      value: 2,
      message: "Name must contain at least 2 characters.",
    },
  },
  shopName: {
    required: "Shop name is required.",
    minLength: {
      value: 2,
      message: "Shop name must contain at least 2 characters.",
    },
  },
  shopAddress: {
    required: "Shop address is required.",
    minLength: {
      value: 5,
      message: "Address must contain at least 5 characters.",
    },
  },
  city: {
    required: "City is required.",
  },
  pincode: {
    required: "PIN code is required.",
    pattern: {
      value: /^\d{6}$/,
      message: "Enter a valid 6-digit PIN code.",
    },
  },
  mobile: {
    required: "Mobile number is required.",
    validate: (value) =>
      mobileRegex.test(value.replace(/\s/g, "")) ||
      "Enter a valid 10-digit mobile number.",
  },
  email: {
    required: "Email address is required.",
    validate: (value) =>
      emailRegex.test(value.trim()) || "Enter a valid email address.",
  },
  password: {
    required: "Password is required.",
    minLength: {
      value: 8,
      message: "Password must contain at least 8 characters.",
    },
    validate: (value) =>
      (/[A-Za-z]/.test(value) && /\d/.test(value)) ||
      "Use both letters and numbers.",
  },
};

const SignupForm = () => {
  const [sendingOtp, setSendingOtp] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);

  const navigate = useNavigate();

  const {
    handleSubmit,
    control,
    register,
    watch,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onTouched",
    defaultValues: {
      ownerName: "",
      shopName: "",
      shopType: "RESTAURANT",
      shopAddress: "",
      city: "",
      pincode: "",
      mobile: "",
      email: "",
      password: "",
      confirmPassword: "",
      termsAccepted: false,
    },
  });

  const password = watch("password", "");

  const passwordScore = [
    password.length >= 8,
    /[A-Za-z]/.test(password) && /\d/.test(password),
    password.length >= 12 || /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  const passwordStrength = ["bg-unavailable", "bg-amber-500", "bg-available"];

  const onSubmit = async (values, verificationToken) => {
    setRegistering(true);

    try {
      const payload = {
        ownerName: values.ownerName.trim(),
        shopName: values.shopName.trim(),
        shopType: values.shopType,
        shopAddress: values.shopAddress.trim(),
        city: values.city.trim(),
        pincode: values.pincode.trim(),
        mobile: values.mobile.replace(/\s/g, ""),
        email: values.email.trim().toLowerCase(),
        password: values.password,
        verificationToken,
      };

      const { data } = await axios.post("/shop/register", payload);

      if (!data.success) {
        throw new Error(data.message || "Registration failed.");
      }

      toasty.success(data.message);
      navigate("/login", { replace: true });
    } catch (error) {
      toasty.error(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong.",
      );
    } finally {
      setRegistering(false);
    }
  };

  const onSendOtp = async (values) => {
    setSendingOtp(true);

    try {
      const email = values.email.trim().toLowerCase();

      const { data } = await axios.post("/auth/send-otp", {
        email,
      });

      if (!data.success) {
        throw new Error(data.message || "Login failed.");
      }
      setShowOtpModal(true);
    } catch (error) {
      toasty.error(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong.",
      );
    } finally {
      setSendingOtp(false);
    }
  };

  const handleVerifyOTP = async (otp) => {
    try {
      setVerifying(true);

      const email = getValues("email").trim().toLowerCase();

      const { data } = await axios.post("/auth/verify-otp", {
        email,
        otp,
      });

      if (!data.success || !data.verificationToken) {
        throw new Error("Email verification failed.");
      }

      setShowOtpModal(false);
      await onSubmit(getValues(), data.verificationToken);
    } catch (error) {
      toasty.error(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong.",
      );
    } finally {
      setVerifying(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      setResending(true);

      const { data } = await axios.post("/auth/send-otp", {
        email: getValues("email").trim().toLowerCase(),
      });

      if (!data.success) {
        throw new Error(data.message || "Unable to resend OTP.");
      }

      toasty.success("OTP sent successfully.");
    } catch (error) {
      toasty.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to resend OTP.",
      );
    } finally {
      setResending(false);
    }
  };

  const renderError = (name) =>
    errors[name]?.message ? (
      <p className="mt-1 text-xs font-medium text-unavailable" role="alert">
        {errors[name].message}
      </p>
    ) : null;

  return (
    <>
      <form
        onSubmit={handleSubmit(onSendOtp)}
        noValidate
        className="w-full space-y-5"
      >
        {/* Owner Details */}
        <div className="space-y-4">
          <CustomInputField
            control={control}
            name="ownerName"
            label="Owner Name"
            rules={inputRules.ownerName}
            placeholder="Enter your full name"
            autoComplete="name"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <CustomInputField
              control={control}
              name="mobile"
              label="Mobile Number"
              rules={inputRules.mobile}
              placeholder="98765 43210"
              type="tel"
              autoComplete="tel"
            />

            <CustomInputField
              control={control}
              name="email"
              label="Email Address"
              rules={inputRules.email}
              placeholder="you@shop.com"
              type="email"
              autoComplete="email"
            />
          </div>
        </div>

        <div className="border-t border-rose-border" />

        {/* Business Details */}
        <div className="space-y-4">
          <CustomInputField
            control={control}
            name="shopName"
            label="Business Name"
            rules={inputRules.shopName}
            placeholder="Enter your business name"
            autoComplete="organization"
          />

          <div>
            <label
              htmlFor="shopType"
              className="mb-1.5 block text-sm font-semibold text-text-primary"
            >
              Business Type
            </label>
            <select
              id="shopType"
              {...register("shopType", {
                required: "Business type is required.",
              })}
              className="w-full rounded-xl border border-field bg-surface px-3.5 py-3 text-sm text-text-primary outline-none transition focus:border-[var(--color-focus)] focus:ring-[3px] focus:ring-[var(--color-focus)]/20"
            >
              <option value="RESTAURANT">Restaurant / Cafe</option>
              <option value="RETAIL">Retail Store</option>
              <option value="SERVICE">Service Business</option>
              <option value="OTHER">Other</option>
            </select>
            {renderError("shopType")}
          </div>

          <CustomInputField
            control={control}
            name="shopAddress"
            label="Business Address"
            rules={inputRules.shopAddress}
            placeholder="Enter your complete business address"
            autoComplete="street-address"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <CustomInputField
              control={control}
              name="city"
              label="City"
              rules={inputRules.city}
              placeholder="Enter city"
              autoComplete="address-level2"
            />

            <CustomInputField
              control={control}
              name="pincode"
              label="PIN Code"
              rules={inputRules.pincode}
              placeholder="462001"
              autoComplete="postal-code"
              maxLength={6}
            />
          </div>
        </div>

        <div className="border-t border-rose-border" />

        {/* Password */}
        <div className="space-y-4">
          <div>
            <CustomInputField
              control={control}
              name="password"
              label="Password"
              type="password"
              rules={inputRules.password}
              placeholder="Minimum 8 characters"
              autoComplete="new-password"
            />

            <div className="mt-2 flex gap-1.5">
              {[0, 1, 2].map((item) => (
                <span
                  key={item}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    item < passwordScore
                      ? passwordStrength[passwordScore - 1]
                      : "bg-rose-border"
                  }`}
                />
              ))}
            </div>

            <p className="mt-1.5 text-xs text-text-muted">
              Use at least 8 characters with letters and numbers.
            </p>
          </div>

          <CustomInputField
            control={control}
            name="confirmPassword"
            label="Confirm Password"
            type="password"
            rules={{
              required: "Please confirm your password.",
              validate: (value) =>
                value === password || "Passwords do not match.",
            }}
            placeholder="Re-enter your password"
            autoComplete="new-password"
          />
        </div>

        {/* Terms */}
        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-text-muted">
            <input
              type="checkbox"
              {...register("termsAccepted", {
                required: "Please accept the terms to continue.",
              })}
              className="mt-0.5 size-4 shrink-0 accent-accent"
            />
            <span>
              I agree to the{" "}
              <a
                href="/terms"
                className="font-semibold text-link hover:underline"
              >
                Terms of Service
              </a>{" "}
              and{" "}
              <a
                href="/privacy"
                className="font-semibold text-link hover:underline"
              >
                Privacy Policy
              </a>
              .
            </span>
          </label>
          {renderError("termsAccepted")}
        </div>

        {/* Submit */}
        <div className="space-y-4">
          <button
            type="submit"
            disabled={sendingOtp || registering}
            className="w-full rounded-xl bg-accent px-4 py-3.5 text-sm font-bold text-primary transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sendingOtp
              ? "Sending OTP..."
              : registering
                ? "Creating Account..."
                : "Create Account"}
          </button>

          <p className="text-center text-sm text-text-muted">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-link hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </form>
      <OtpModal
        isOpen={showOtpModal}
        onClose={() => setShowOtpModal(false)}
        email={getValues("email").trim().toLowerCase()}
        onVerify={handleVerifyOTP}
        onResend={handleResendOTP}
        loading={verifying}
        resendLoading={resending}
      />
    </>
  );
};

export default SignupForm;
