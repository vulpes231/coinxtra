import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changePass, resetChangePass } from "../features/userSlice";

const Changepass = () => {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    password: "",
    newPassword: "",
    confirmPass: "",
  });

  const [error, setError] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);

  const { updatePassLoading, updatePassError, passUpdated } = useSelector(
    (state) => state.user,
  );

  const handleInput = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handlePass = (e) => {
    e.preventDefault();

    setError("");

    if (!form.password || !form.newPassword || !form.confirmPass) {
      setError("Please complete all fields.");
      return;
    }

    if (form.newPassword.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }

    if (form.newPassword !== form.confirmPass) {
      setError("New passwords do not match.");
      return;
    }

    if (form.password === form.newPassword) {
      setError(
        "Your new password must be different from your current password.",
      );
      return;
    }

    dispatch(changePass(form));
  };

  useEffect(() => {
    if (updatePassError) {
      setError(
        typeof updatePassError === "string"
          ? updatePassError
          : "Unable to update password. Please try again.",
      );
    }
  }, [updatePassError]);

  useEffect(() => {
    if (!error) return;

    const timeout = setTimeout(() => {
      setError("");
    }, 4000);

    return () => clearTimeout(timeout);
  }, [error]);

  useEffect(() => {
    if (!passUpdated) return;

    setForm({
      password: "",
      newPassword: "",
      confirmPass: "",
    });

    const timeout = setTimeout(() => {
      dispatch(resetChangePass());
    }, 3000);

    return () => clearTimeout(timeout);
  }, [passUpdated, dispatch]);

  return (
    <div className="w-full">
      <form onSubmit={handlePass} className="space-y-5">
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">
            Current password
          </label>

          <input
            type={showPasswords ? "text" : "password"}
            name="password"
            value={form.password}
            onChange={handleInput}
            placeholder="Enter current password"
            autoComplete="current-password"
            disabled={updatePassLoading}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-yellow-500 focus:bg-white focus:ring-2 focus:ring-yellow-100 disabled:opacity-60"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">
            New password
          </label>

          <input
            type={showPasswords ? "text" : "password"}
            name="newPassword"
            value={form.newPassword}
            onChange={handleInput}
            placeholder="Enter new password"
            autoComplete="new-password"
            disabled={updatePassLoading}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-yellow-500 focus:bg-white focus:ring-2 focus:ring-yellow-100 disabled:opacity-60"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">
            Confirm new password
          </label>

          <input
            type={showPasswords ? "text" : "password"}
            name="confirmPass"
            value={form.confirmPass}
            onChange={handleInput}
            placeholder="Confirm your new password"
            autoComplete="new-password"
            disabled={updatePassLoading}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-yellow-500 focus:bg-white focus:ring-2 focus:ring-yellow-100 disabled:opacity-60"
          />
        </div>

        <label className="flex w-fit cursor-pointer items-center gap-2 text-xs text-slate-500">
          <input
            type="checkbox"
            checked={showPasswords}
            onChange={(e) => setShowPasswords(e.target.checked)}
            className="accent-yellow-500"
          />
          Show passwords
        </label>

        {error && (
          <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </div>
        )}

        {passUpdated && (
          <div className="rounded-lg border border-green-100 bg-green-50 px-3 py-2 text-sm text-green-600">
            Password updated successfully.
          </div>
        )}

        <button
          type="submit"
          disabled={updatePassLoading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-500 px-5 py-3 text-sm font-semibold capitalize text-white shadow-sm transition hover:bg-yellow-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {updatePassLoading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Updating password...
            </>
          ) : (
            "Update password"
          )}
        </button>
      </form>
    </div>
  );
};

export default Changepass;
