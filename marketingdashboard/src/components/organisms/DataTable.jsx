import React from "react";
import TableHeader from "../molecules/TableHeader";
import TableRow from "../molecules/TableRow";

export default function DataTable({
  columns,
  data,
  sortConfig,
  onSort,
  loading,
  className = {},
  defaultRow = 11,
}) {
  // Create an array for loading rows
  const loadingRows = Array.from({ length: defaultRow });

  return (
    <table className="data-table">
      <TableHeader
        columns={columns}
        sortConfig={sortConfig}
        onSort={onSort}
        sNo={false}
      />

      <tbody className={`table-body ${className.tbody}`}>
        {loading ? (
          loadingRows.map((_, index) => (
            <tr key={`loader-${index}`} className="loader-row">
              <td colSpan={columns.length}>
                <div className="loader-skeleton"></div>
              </td>
            </tr>
          ))
        ) : data.length > 0 ? (
          data.map((row) => (
            <TableRow
              key={row.id || Math.random()}
              row={row}
              columns={columns}
              className="table-row"
            />
          ))
        ) : (
          <tr>
            <td
              colSpan={columns.length}
              style={{ textAlign: "center", padding: "20px" }}
            >
              No Data Found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
