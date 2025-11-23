import React from "react";

export default function SelectAtom({ value, onChange, options, className, loading, name = '',placeholder }) {
  return (
    <select
      value={value}
      onChange={onChange}
      className={`select-field ${className}`}
      disabled={loading}   // optional: disables the select while loading
      name={name}
    >
      <option value="">{placeholder}</option>

      {loading ? (
        <option>Loading...</option>
      ) : (
        options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))
      )}
    </select>
  );
}
