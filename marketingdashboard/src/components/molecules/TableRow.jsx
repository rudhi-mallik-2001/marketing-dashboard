import TableDataCellAtom from "../atoms/TableDataCellAtom";

export default function TableRow({ row, columns, sNo = '', className = '' }) {
  return (
    <tr className={`${className}`}>
      {
        sNo && <TableDataCellAtom >
          {sNo}
        </TableDataCellAtom>
      }
      {columns.map((col) => (
        <TableDataCellAtom key={col.key}>
          {row[col.key]}
        </TableDataCellAtom>
      ))}
    </tr>
  );
}
