import React from "react";
import { FaSort } from "react-icons/fa";
import { FaSortDown } from "react-icons/fa";
import { FaSortUp } from "react-icons/fa";
import IconAtom from "./IconAtom";

export default function TableHeaderCellAtom({
  label = '',
  sortable = false,
  onSort = () => { },
  sortOrder = 'asc'
}) {
  return (
    <th className="table-header-cell " onClick={sortable ? onSort : null}>
      <div className="w-full d-flex flex-row justify-content-between flex-nowrap">
        {label}
        {sortable && (
          <IconAtom>
            {sortOrder === "asc" ? <FaSortUp /> : sortOrder === "desc" ? <FaSortDown /> : <FaSort />}
          </IconAtom>
        )}
      </div>
    </th>
  );
}
