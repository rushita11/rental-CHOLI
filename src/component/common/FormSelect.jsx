import React from "react";

export const FormSelect = ({
  label,
  name,
  value,
  onChange,
  onBlur,
  options = [],
  error,
  touched,
  placeholder = "Select",
  disabled = false,
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-2 block text-sm font-semibold text-slate-800">
          {label}
        </label>
      )}

      <select
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        className={`
          h-11
          w-full
          cursor-pointer
          rounded-xl
          border
          bg-white
          px-4
          text-sm
          text-slate-700
          outline-none
          transition-all

          ${
            error && touched
              ? "border-red-500 focus:border-red-500"
              : "border-[#ead6cb] focus:border-[#97002f]"
          }

          disabled:cursor-not-allowed
          disabled:bg-[#fff4ec]
          disabled:text-slate-400
        `}
      >
        <option value="">{placeholder}</option>

        {options.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      {error && touched && (
        <p className="mt-1 text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};