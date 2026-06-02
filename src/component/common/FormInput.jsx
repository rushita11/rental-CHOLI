import React from "react";

export const FormInput = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  touched,
  readOnly = false,
  width = "w-full",
}) => {
  return (
    <div className={width}>
      {label && (
        <label className="mb-2 block text-sm font-semibold text-slate-800">
          {label}
        </label>
      )}

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        readOnly={readOnly}
        className={`
          h-11
          w-full
          rounded-xl
          border
          px-4
          text-sm
          outline-none
          transition-all

          ${
            error && touched
              ? "border-red-500"
              : "border-[#ead6cb] focus:border-[#97002f]"
          }

          ${
            readOnly
              ? "bg-[#fff4ec] text-[#97002f] font-semibold"
              : "bg-white"
          }
        `}
      />

      {error && touched && (
        <p className="mt-1 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};