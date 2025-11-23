// src/services/api/transforms.js

import fullData from "../marketing_dashboard_data.json";

/** --------------------------------------------
 * 1️⃣ BAR CHART — Channel Performance
 * data = [{ channel: "TikTok", value: 10 }, ...]
 * --------------------------------------------- */
// src/services/api/transforms.js

/*
  PARAMETERS:
  metric = "impressions" (or clicks, spend, conversions...)
  region = "" → all regions
  combine = true → Channel + Region ("TikTok Asia")
  combine = false → Only Channel totals
*/

export function getBarChartData({
  metric = "impressions",
  region = "",
  combine = false,
}) {
  const results = {};

  fullData.forEach((item) => {
    const channel = item.channel || "Unknown";
    const itemRegion = item.region || "Unknown";

    const rawValue = Number(item[metric]) || 0;

    // Case 1: Region filter applied → only count if region matches
    if (region && itemRegion !== region) return;

    let label = channel;

    // Case 2: Combine channel + region label → "TikTok Asia"
    if (combine) {
      const regionLabel = region || itemRegion;
      label = `${channel} ${regionLabel}`;
    }

    if (!results[label]) results[label] = 0;

    results[label] += rawValue;
  });

  // Convert to final array format
  return Object.keys(results).map((label) => ({
    label,
    value: results[label],
  }));
}

/** --------------------------------------------
 * 2️⃣ PIE CHART — Region Distribution
 * data = [{ region: "Europe", value: 50 }, ...]
 * --------------------------------------------- */
export function getRegionDistribution() {
  const map = {};

  fullData.forEach((item) => {
    const key = item.region || "Unknown";

    if (!map[key]) map[key] = 0;
    map[key] += 1; // count how many items per region
  });

  return Object.keys(map).map((region) => ({
    region,
    value: map[region],
  }));
}

/** --------------------------------------------
 * 3️⃣ SCATTER CHART — Spend vs Impressions
 * data = full original items
 * --------------------------------------------- */
export function getScatterData() {
  return fullData.map((item) => ({
    spend: Number(item.spend) || 0,
    impressions: Number(item.impressions) || 0,
    channel: item.channel || "",
    region: item.region || "",
  }));
}
