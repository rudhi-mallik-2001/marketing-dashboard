// src/components/charts/PieChartAtom.jsx
import React from "react";
import {
  PieChart, Pie, Tooltip, ResponsiveContainer, Cell
} from "recharts";

export default function PieChartAtom({
  data = [],
  labelKey = "region",
  valueKey = "value",
  title = "Pie Chart",
}) {
  const safeData = Array.isArray(data)
    ? data.map((d) => ({
        ...d,
        [labelKey]: d[labelKey] || "N/A",
        [valueKey]: d[valueKey] || 0,
      }))
    : [];

  return (
    <div className="chart-container">
      <h3 className="chart-title">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            dataKey={valueKey}
            nameKey={labelKey}
            data={safeData}
            outerRadius={120}
            label
          >
            {safeData.map((_, idx) => (
              <Cell key={idx} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
