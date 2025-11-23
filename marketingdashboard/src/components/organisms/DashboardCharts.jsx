import React, { useState } from "react";

import { useBarChartData } from "../../hooks/useBarChartData";

import BarChartAtom from "../atoms/BarChartAtom";
import PieChartAtom from "../atoms/PieChartAtom";
import ScatterChartAtom from "../atoms/ScatterChartAtom";
import { useRegionsOptions } from "../../hooks/useRegionsOptions";
import FilterDropdown from "../molecules/FilterDropdown";

const initialValue = {
    metric: "impressions",
    region: "",
    combine: false
}
const option = ['Impressions', 'Clicks', 'Conversions', 'Spend']
export default function DashboardCharts() {
    const [config, setConfig] = useState(initialValue);

    const { data: barData, loading: barLoading } = useBarChartData(config);
    const handleRegionChange = (e) => {
    const { name, value } = e.target;

    setConfig(prev => {
        if (name === "metric") {
            if (!value.trim()) {
                return {
                    ...prev,
                    [name]: "impressions",
                };
            }

            return {
                ...prev,
                [name]: value.toLowerCase(),
            };
        }

        return {
            ...prev,
            [name]: value,
        };
    });
};

    // console.log(config)
    const { regions: regionsOptions, loading: regionslLoading } = useRegionsOptions();
    return (
        <div className="charts-wrapper d-flex flex-column justify-content-center align-items-center gap-2 ">

            {/* ================= BUTTONS ================= */}
            <div className="d-flex flex-row justify-content-center align-items-center gap-2">
                <button className="btn btn-primary text-dark"
                    onClick={() => setConfig(initialValue)}
                >
                    Reset
                </button>


                <FilterDropdown
                    onChange={handleRegionChange}
                    options={regionsOptions}
                    loading={regionslLoading}
                    className={'w-fit'}
                    name={'region'}
                    placeholder="Select Region"
                />
                <FilterDropdown
                    onChange={handleRegionChange}
                    options={option}
                    loading={regionslLoading}
                    className={'w-fit'}
                    name={'metric'}
                    placeholder="Select metric"
                />


            </div>

            {/* ================= BAR CHART ================= */}
            <div className="w-100">
                <BarChartAtom
                    data={barData}
                    xKey="label"
                    yKey="value"
                    title={`Bar Chart - ${config.region} (${config.metric})`}
                />
            </div>
        </div>
    );
}
