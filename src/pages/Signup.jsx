import React, { useEffect, useState } from "react";
import { MdLock, MdMail, MdVisibility, MdVisibilityOff } from "react-icons/md";
import { FaPhone, FaUser, FaArrowRight, FaShieldHalved } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, resetRegister } from "../features/registerSlice";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    phone: "",
    email: "",
    password: "",
    confirmPass: "",
    firstName: "",
    lastName: "",
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { registerLoading, registerError, userRegistered } = useSelector(
    (state) => state.register,
  );

  const handleInput = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const requiredFields = [
      "firstName",
      "lastName",
      "username",
      "phone",
      "email",
      "password",
      "confirmPass",
    ];

    const hasEmptyField = requiredFields.some((field) => !form[field].trim());

    if (hasEmptyField) {
      setError("All fields are required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPass) {
      setError("Passwords do not match.");
      return;
    }

    // Send only the fields expected by the registration API.
    const { confirmPass, ...registrationData } = form;

    dispatch(
      registerUser({
        ...registrationData,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      }),
    );
  };

  useEffect(() => {
    if (registerError) {
      setError(
        typeof registerError === "string"
          ? registerError
          : "Unable to create your account. Please try again.",
      );
    }
  }, [registerError]);

  useEffect(() => {
    if (!error) return;

    const timeout = setTimeout(() => {
      setError("");
    }, 4000);

    return () => clearTimeout(timeout);
  }, [error]);

  useEffect(() => {
    if (!userRegistered) return;

    const timeout = setTimeout(() => {
      dispatch(resetRegister());
      navigate("/login", { replace: true });
    }, 2000);

    return () => clearTimeout(timeout);
  }, [userRegistered, dispatch, navigate]);

  useEffect(() => {
    document.title = "CoinXtra - Signup";
  }, []);

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-11 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-yellow-500 focus:bg-white focus:ring-2 focus:ring-yellow-100 disabled:opacity-60";

  const iconClass = "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400";

  return (
    <section className="relative flex min-h-[calc(100vh-56px)] items-center justify-center overflow-hidden bg-slate-50 px-4 py-12 font-[Poppins]">
      {/* Background decoration */}
      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-yellow-100/60 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-slate-200/60 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-2xl md:grid-cols-2">
        {/* Left information panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-10 text-white md:flex">
          <div className="absolute -right-20 top-20 h-64 w-64 rounded-full border-[40px] border-yellow-500/10" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full border-[40px] border-yellow-500/10" />

          <div className="relative z-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-500 text-xl font-bold">
              C
            </div>

            <h1 className="mt-8 text-3xl font-bold leading-tight">
              Start your journey with
              <span className="block text-yellow-400">CoinXtra.</span>
            </h1>

            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
              Create your account and get access to your digital asset
              dashboard, wallet management, and transaction tools.
            </p>
          </div>

          <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-400">
                <FaShieldHalved />
              </div>

              <div>
                <p className="text-sm font-semibold">Account security</p>
                <p className="mt-1 text-xs text-slate-400">
                  Keep your credentials private and secure.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Registration form */}
        <div className="p-6 sm:p-10 md:p-9 lg:p-12">
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-yellow-600">
              Create account
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-800">
              Get started today
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Fill in your details to create your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* First and last name */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-600">
                  First name
                </label>

                <div className="relative">
                  <FaUser className={iconClass} />

                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleInput}
                    placeholder="First name"
                    autoComplete="given-name"
                    disabled={registerLoading || userRegistered}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-600">
                  Last name
                </label>

                <div className="relative">
                  <FaUser className={iconClass} />

                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleInput}
                    placeholder="Last name"
                    autoComplete="family-name"
                    disabled={registerLoading || userRegistered}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Username */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Username
              </label>

              <div className="relative">
                <FaUser className={iconClass} />

                <input
                  type="text"
                  name="username"
                  value={form.username}
                  onChange={handleInput}
                  placeholder="Choose a username"
                  autoComplete="username"
                  disabled={registerLoading || userRegistered}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Phone number
              </label>

              <div className="relative">
                <FaPhone className={iconClass} />

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleInput}
                  placeholder="Enter phone number"
                  autoComplete="tel"
                  disabled={registerLoading || userRegistered}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Email address
              </label>

              <div className="relative">
                <MdMail className={`${iconClass} text-lg`} />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInput}
                  placeholder="Enter email address"
                  autoComplete="email"
                  disabled={registerLoading || userRegistered}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Password fields */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-600">
                  Password
                </label>

                <div className="relative">
                  <MdLock className={`${iconClass} text-lg`} />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleInput}
                    placeholder="Create password"
                    autoComplete="new-password"
                    disabled={registerLoading || userRegistered}
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-lg text-slate-400 hover:text-yellow-600"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-600">
                  Confirm password
                </label>

                <div className="relative">
                  <MdLock className={`${iconClass} text-lg`} />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPass"
                    value={form.confirmPass}
                    onChange={handleInput}
                    placeholder="Confirm password"
                    autoComplete="new-password"
                    disabled={registerLoading || userRegistered}
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-lg text-slate-400 hover:text-yellow-600"
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <MdVisibilityOff />
                    ) : (
                      <MdVisibility />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Login link */}
            <div className="flex justify-end pt-1">
              <p className="text-xs text-slate-400">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-yellow-600 hover:text-yellow-700"
                >
                  Sign in
                </Link>
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs text-red-600">
                {error}
              </div>
            )}

            {/* Success */}
            {userRegistered && (
              <div className="rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-xs text-green-600">
                Account created successfully. Redirecting to login...
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={registerLoading || userRegistered}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-yellow-500/20 transition hover:bg-yellow-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {registerLoading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Creating account...
                </>
              ) : (
                <>
                  Create account
                  <FaArrowRight />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-[10px] text-slate-400">
            Keep your account credentials safe and never share your password.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Signup;
