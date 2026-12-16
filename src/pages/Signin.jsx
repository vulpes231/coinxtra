import React, { useEffect, useState } from "react";
import { Input } from "../components";
import { MdLock, MdVisibility, MdVisibilityOff } from "react-icons/md";
import { FaUser, FaArrowRight, FaShieldHalved } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, resetLogin } from "../features/loginSlice";

const Signin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { loginLoading, loginError, accessToken } = useSelector(
    (state) => state.login,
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

    if (!form.username.trim() || !form.password) {
      setError("Please enter your username and password.");
      return;
    }

    dispatch(
      loginUser({
        username: form.username.trim(),
        password: form.password,
      }),
    );
  };

  useEffect(() => {
    if (loginError) {
      setError(
        typeof loginError === "string"
          ? loginError
          : "Unable to sign in. Please check your credentials.",
      );
    }
  }, [loginError]);

  useEffect(() => {
    if (!error) return;

    const timeout = setTimeout(() => {
      dispatch(resetLogin());
      setError("");
    }, 3000);

    return () => clearTimeout(timeout);
  }, [error]);

  useEffect(() => {
    if (!accessToken) return;

    const timeout = setTimeout(() => {
      sessionStorage.setItem("accessToken", JSON.stringify(accessToken));

      dispatch(resetLogin());
      window.location.href = "/dashboard";
    }, 1000);

    return () => clearTimeout(timeout);
  }, [accessToken, dispatch, navigate]);

  useEffect(() => {
    document.title = "CoinXtra - Signin";
  }, []);

  return (
    <section className="relative flex min-h-[calc(100vh-56px)] items-center justify-center overflow-hidden bg-slate-50 px-4 py-12 font-[Poppins]">
      {/* Background decoration */}
      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-yellow-100/60 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-slate-200/60 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-2xl md:grid-cols-2">
        {/* Left panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-10 text-white md:flex">
          <div className="absolute -right-20 top-20 h-64 w-64 rounded-full border-[40px] border-yellow-500/10" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full border-[40px] border-yellow-500/10" />

          <div className="relative z-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-500 text-xl font-bold text-white">
              C
            </div>

            <h1 className="mt-8 text-3xl font-bold leading-tight">
              Welcome to
              <span className="block text-yellow-400">CoinXtra.</span>
            </h1>

            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
              Your digital asset dashboard. Manage your wallet, monitor
              transactions, and stay connected to your account.
            </p>
          </div>

          <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-400">
                <FaShieldHalved />
              </div>

              <div>
                <p className="text-sm font-semibold">Secure access</p>
                <p className="mt-1 text-xs text-slate-400">
                  Your account security matters.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Login form */}
        <div className="p-6 sm:p-10 md:p-12">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-yellow-600">
              Account access
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-800">
              Sign in to your account
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Enter your credentials to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Username
              </label>

              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400" />

                <Input
                  type="text"
                  placeholder="Enter your username"
                  value={form.username}
                  onChange={handleInput}
                  name="username"
                  autoComplete="off"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Password
              </label>

              <div className="relative">
                <MdLock className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400" />

                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleInput}
                  name="password"
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-slate-400 transition hover:text-yellow-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                </button>
              </div>
            </div>

            {/* Links */}
            <div className="flex items-center justify-between gap-3 text-xs">
              <Link
                to="/forgot-password"
                className="font-medium text-yellow-600 transition hover:text-yellow-700"
              >
                Forgot password?
              </Link>

              <p className="text-slate-400">
                No account?{" "}
                <Link
                  to="/register"
                  className="font-semibold text-yellow-600 hover:text-yellow-700"
                >
                  Create one
                </Link>
              </p>
            </div>

            {/* Messages */}
            {error && (
              <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs text-red-600">
                {error}
              </div>
            )}

            {accessToken && (
              <div className="rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-xs text-green-600">
                Login successful. Redirecting to your dashboard...
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loginLoading || !!accessToken}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-yellow-500/20 transition hover:bg-yellow-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loginLoading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <FaArrowRight />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-[11px] text-slate-400">
            By signing in, you agree to use your account responsibly.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Signin;
