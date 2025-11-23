import React, { useState, useRef } from "react";
import InputAtom from "../atoms/InputAtom";
import IconAtom from "../atoms/IconAtom";

export default function SearchBox({ onChange }) {
  const [value, setValue] = useState("");
  const debounceRef = useRef(null); // store timeout ID

  const handleInput = (e) => {
    const newValue = e.target.value;
    setValue(newValue);

    // Clear previous debounce if any
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    // Set new debounce
    debounceRef.current = setTimeout(() => {
      onChange(newValue); // call parent after 300ms of inactivity
    }, 300);
  };

  return (
    <div className="search-box">
      <IconAtom>🔍</IconAtom>
      <InputAtom
        value={value}
        onChange={handleInput}
        placeholder="Search..."
        className="search-input"
      />
    </div>
  );
}
