"use client";

import React from "react"; // ✅ this fixes the error

function Button({ children, className, variant = "primary", disabled, onClick, ...props }) {
  const baseStyle = `font-bold py-2 px-4 rounded-lg transition-colors`;
  const primaryStyle = `bg-[#f56551] hover:bg-[#e04f3d] text-white`;
  const outlineStyle = `border border-[#f56551] text-[#f56551] hover:bg-[#ffeae8]`;
  const disabledStyle = `opacity-50 cursor-not-allowed`;

  let buttonStyle = baseStyle;

  if (variant === "primary") {
    buttonStyle += ` ${primaryStyle}`;
  } else if (variant === "outline") {
    buttonStyle += ` ${outlineStyle}`;
  }

  if (disabled) {
    buttonStyle += ` ${disabledStyle}`;
  }

  if (className) {
    buttonStyle += ` ${className}`;
  }

  return (
    <button className={buttonStyle} disabled={disabled} onClick={onClick} {...props}>
      {children}
    </button>
  );
}

export default Button;
