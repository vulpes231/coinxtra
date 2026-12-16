import React from "react";

const Input = ({
  name,
  placeholder,
  value,
  onChange,
  type = "text",
  autoComplete,
  className = "",
  disabled = false,
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      name={name}
      autoComplete={autoComplete}
      disabled={disabled}
      className={`w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-5 text-sm text-slate-800 outline-none transition placeholder:text-xs placeholder:text-slate-400 focus:border-yellow-500 focus:bg-white focus:ring-4 focus:ring-yellow-500/10 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    />
  );
};

export default Input;
