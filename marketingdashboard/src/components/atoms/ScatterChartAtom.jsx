// src/components/charts/ScatterChartAtom.jsx
import React from "react";
import {
    ScatterChart, Scatter, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer
} from "recharts";

export default function ScatterChartAtom({
    data = [],
    xKey = "spend",
    yKey = "impressions",
    title = "Scatter Chart",
}) {
    const safeData = Array.isArray(data)
        ? data.map((d) => ({
            ...d,
            [xKey]: Number(d[xKey]) || 0,
            [yKey]: Number(d[yKey]) || 0,
        }))
        : [];

    return (
        <div className="chart-container">
            <h3 className="chart-title">{title}</h3>
            <ResponsiveContainer width="100%" height={300}>
                <ScatterChart>
                    <CartesianGrid />
                    <XAxis type="number" dataKey={xKey} name={xKey} />
                    <YAxis type="number" dataKey={yKey} name={yKey} />
                    <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                    <Scatter data={safeData} />
                </ScatterChart>
            </ResponsiveContainer>
        </div>
    );
}
