import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";
import { validateLoginForm, validateRegisterForm } from "../utils/authHelpers";
import { ROUTES } from "../../../constants/routes";

const AuthForm = ({ mode }) => {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const heading = isRegister ? "Create your account" : "Welcome back";

  const validateField = (name, value, currentValues) => {
    const vals = { ...currentValues, [name]: value };
    const allErrors = isRegister
      ? validateRegisterForm(vals)
      : validateLoginForm(vals);
    return allErrors[name] || "";
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const fieldError = validateField(name, value, formValues);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value, formValues);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const allTouched = isRegister
      ? { name: true, email: true, password: true, confirmPassword: true }
      : { email: true, password: true };
    setTouched(allTouched);

    const nextErrors = isRegister
      ? validateRegisterForm(formValues)
      : validateLoginForm(formValues);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      triggerShake();
      return;
    }

    setIsSubmitting(true);

    if (isRegister) {
      const result = await register({
        name: formValues.name.trim(),
        email: formValues.email.trim(),
        password: formValues.password,
      });

      if (!result.success) {
        setIsSubmitting(false);
        toast.error(result.message || "Registration failed. Please try again.");
        return;
      }

      toast.success("Account created! Welcome to RailGo.");
      navigate(ROUTES.TRAINS, { replace: true });
      return;
    }

    const result = await login({
      email: formValues.email.trim(),
      password: formValues.password,
    });

    setIsSubmitting(false);

    if (!result.success) {
      toast.error(
        result.message || "Login failed. Please check your credentials.",
      );
      triggerShake();
      return;
    }

    toast.success("Welcome back!");
    navigate(ROUTES.TRAINS, { replace: true });
  };

  const inputClass = (field) => {
    const hasError = touched[field] && errors[field];
    return [
      "h-10 w-full rounded-lg border bg-white px-3.5 text-sm text-slate-900",
      "placeholder:text-slate-400 transition-all duration-200",
      "dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500",
      hasError
        ? "border-red-500 dark:border-red-500"
        : "border-slate-300 dark:border-slate-700 focus:border-green-600 dark:focus:border-green-500",
    ].join(" ");
  };

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-slate-200 bg-white px-7 pb-7 pt-6 shadow-[0_4px_24px_rgba(15,23,42,0.07)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-[0_4px_24px_rgba(0,0,0,0.25)] ${
        isShaking ? "animate-shake" : ""
      }`}
    >
      {/* Heading */}
      <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
        {heading}
      </h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {isRegister
          ? "Sign up to start booking your trips."
          : "Log in to continue to your account."}
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
        {/* Full name (register only) */}
        {isRegister && (
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Full name
            </label>
            <input
              type="text"
              name="name"
              value={formValues.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass("name")}
              placeholder="Your full name"
              autoComplete="name"
            />
            {touched.name && errors.name && (
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
                <AlertCircle size={12} strokeWidth={2.5} />
                {errors.name}
              </p>
            )}
          </div>
        )}

        {/* Email */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formValues.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass("email")}
            placeholder="you@example.com"
            autoComplete="email"
          />
          {touched.email && errors.email && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
              <AlertCircle size={12} strokeWidth={2.5} />
              {errors.email}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <div className="mb-1 flex items-center justify-between">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Password
            </label>
            {!isRegister && (
              <button
                type="button"
                onClick={() =>
                  toast("Password reset coming soon.", { icon: "🔒" })
                }
                className="text-xs text-slate-400 transition-all duration-200 hover:text-green-600 dark:text-slate-500 dark:hover:text-green-500"
              >
                Forgot password?
              </button>
            )}
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formValues.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`${inputClass("password")} pr-10`}
              placeholder={isRegister ? "e.g. Secret@123" : "Your password"}
              autoComplete={isRegister ? "new-password" : "current-password"}
            />
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 transition-all duration-200 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {/* Hint (register only, no error) */}
          {isRegister && !(touched.password && errors.password) && (
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
              Uppercase, lowercase, number & special char (@$!%*?&)
            </p>
          )}
          {/* Error */}
          {touched.password && errors.password && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
              <AlertCircle size={12} strokeWidth={2.5} />
              {errors.password}
            </p>
          )}
        </div>

        {/* Confirm password (register only) */}
        {isRegister && (
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Confirm password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formValues.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`${inputClass("confirmPassword")} pr-10`}
                placeholder="Re-enter your password"
                autoComplete="new-password"
              />
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowConfirmPassword((v) => !v)}
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 transition-all duration-200 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {touched.confirmPassword && errors.confirmPassword && (
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
                <AlertCircle size={12} strokeWidth={2.5} />
                {errors.confirmPassword}
              </p>
            )}
          </div>
        )}

        {/* Submit button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 text-sm font-semibold text-white transition-all duration-200 hover:bg-green-700 active:bg-green-800 disabled:cursor-wait disabled:opacity-75"
        >
          {isSubmitting && <Loader2 size={15} className="animate-spin" />}
          {isSubmitting
            ? isRegister
              ? "Creating account..."
              : "Logging in..."
            : isRegister
              ? "Create account"
              : "Continue"}
        </button>
      </form>

      {/* Switch mode link */}
      <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
        {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
        <Link
          to={isRegister ? ROUTES.LOGIN : ROUTES.REGISTER}
          className="font-medium text-green-600 transition-all duration-200 hover:text-green-700 hover:underline dark:text-green-500 dark:hover:text-green-400"
        >
          {isRegister ? "Log in" : "Sign up"}
        </Link>
      </p>
    </div>
  );
};

export default AuthForm;
