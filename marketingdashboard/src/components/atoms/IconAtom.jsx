import React from "react";

export default function IconAtom({ children, className }) {
  return <span className={`icon ${className}`}>{children}</span>;
}
