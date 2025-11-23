import React, { useState } from "react";
import SelectAtom from "../atoms/SelectAtom";

export default function FilterDropdown({ onChange, options ,loading,name="",placeholder="Select"}) {
  const [selected, setSelected] = useState("");

  const handleSelect = (e) => {
    const val = e.target.value;

    setSelected(val);

    onChange(e);
  };

  return (
    <SelectAtom
      value={selected}
      onChange={handleSelect}
      options={options}
      loading={loading}
      name={name}
      placeholder={placeholder}
    />
  );
}
