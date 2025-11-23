// src/services/api/data.service.js

import fullData from "../marketing_dashboard_data.json";

export function getSearchSortedFiltered({
  search = "",
  sortField = "",
  sortOrder = "asc",
  filterChannel = "",
  filterRegion = "",
}) {
  let filtered = [...fullData];

  if (search) {
    const s = search.toLowerCase();
    filtered = filtered.filter(
      (item) =>
        item.channel.toLowerCase().includes(s) ||
        item.region.toLowerCase().includes(s)
    );
  }

  if (filterChannel) {
    filtered = filtered.filter((item) => item.channel === filterChannel);
  }

  if (filterRegion) {
    console.log(filterRegion);
    filtered = filtered.filter((item) => item.region === filterRegion);
  }

  if (sortField) {
    filtered.sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];

      // 🟢 If values are numbers → normal numeric sort
      if (typeof valA === "number" && typeof valB === "number") {
        return sortOrder === "asc" ? valA - valB : valB - valA;
      }

      // 🟢 If values are strings → alphabetical sort
      if (typeof valA === "string" && typeof valB === "string") {
        return sortOrder === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }

      return 0;
    });
  }

  return filtered;
}

export function getPaginatedData(params) {
  const {
    page = 1,
    limit = 20,
    search,
    sortField,
    sortOrder,
    filterChannel,
    filterRegion,
  } = params;

  const processed = getSearchSortedFiltered({
    search,
    sortField,
    sortOrder,
    filterChannel,
    filterRegion,
  });

  const start = (page - 1) * limit;
  const end = start + limit;

  return {
    page,
    limit,
    total: processed.length,
    totalPages: Math.ceil(processed.length / limit),
    data: processed.slice(start, end),
  };
}

export function getAllChannels() {
  const channels = [...new Set(fullData.map((item) => item.channel))];
  return channels;
}

export function getAllRegions() {
  const regions = [...new Set(fullData.map((item) => item.region))];
  return regions;
}
