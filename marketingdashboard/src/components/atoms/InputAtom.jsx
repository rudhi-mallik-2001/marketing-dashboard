import React from "react";

export default function InputAtom({ value, onChange, placeholder, className }) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`input-field ${className}`}
    />
  );
}
