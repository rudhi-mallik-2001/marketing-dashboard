// src/components/charts/BarChartAtom.jsx
import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer,
} from "recharts";

// Format numbers to K, L, Cr automatically
const formatNumber = (num) => {
  if (num >= 10000000) return (num / 10000000).toFixed(1) + " Cr";
  if (num >= 100000) return (num / 100000).toFixed(1) + " L";
  if (num >= 1000) return (num / 1000).toFixed(1) + " K";
  return num;
};

export default function BarChartAtom({
  data = [],
  xKey = "channel",
  yKey = "value",
  title = "Bar Chart",
}) {
  const safeData = Array.isArray(data)
    ? data.map((d) => ({
        ...d,
        [xKey]: d[xKey] || "N/A",
        [yKey]: Number(d[yKey]) || 0,
      }))
    : [];

  return (
    <div className="chart-container">
      <h3 className="chart-title">{title}</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={safeData}>
          <CartesianGrid strokeDasharray="3 3" />
          
          <XAxis dataKey={xKey} />
          
          <YAxis tickFormatter={(v) => formatNumber(v)} />

          <Tooltip formatter={(v) => formatNumber(v)} />

          {/* IMPORTANT → without fill bars will not appear */}
          <Bar dataKey={yKey} fill="#4A90E2" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
