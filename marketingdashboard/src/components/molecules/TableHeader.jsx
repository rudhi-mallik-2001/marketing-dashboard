import React from "react";
import TableHeaderCellAtom from "../atoms/TableHeaderCellAtom";

export default function TableHeader({ columns, sortConfig, onSort, sNo, className = "" }) {
  return (
    <thead className={`table-header ${className}`}>
      <tr>
        {
          sNo && <TableHeaderCellAtom label={'S.No'} />
        }

        {columns.map((col) => (
          <TableHeaderCellAtom
            key={col.key}
            label={col.label}
            sortable={col.sortable}
            sortOrder={sortConfig.key === col.key ? sortConfig.order : ""}
            onSort={() => onSort(col.key)}
          />
        ))}
      </tr>
    </thead>
  );
}
