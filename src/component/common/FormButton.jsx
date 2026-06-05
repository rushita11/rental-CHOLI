import React from "react";

export const FormButton = ({
  type = "button",
  title,
  icon,
  onClick,
  className = "",
  disabled = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#97002f] px-5 py-2 text-sm font-semibold transition-all duration-200 hover:bg-[#7a0026] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {icon}
      {title}
    </button>
  );
};