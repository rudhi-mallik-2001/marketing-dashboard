import React, { useCallback } from "react";
import SearchBox from "../molecules/SearchBox";
import FilterDropdown from "../molecules/FilterDropdown";
import { useChannelOptions } from "../../hooks/useChannelOptions";
import { useRegionsOptions } from "../../hooks/useRegionsOptions";
import { usePagination } from "../../hooks/usePagination";

export default function FilterPanel() {

  const { updateParams } = usePagination();
  
/** --------------------------------------------
 * SEARCH HANDLER
 * --------------------------------------------- */
const handleSearch = useCallback(
  (value) => {
    updateParams({ search: value, page: 1 });
  },
  [updateParams] // include all external dependencies
);

/** --------------------------------------------
 * FILTER BY CHANNEL
 * --------------------------------------------- */
const handleChannelChange = useCallback(
  (e) => {
    updateParams({ filterChannel: e.target.value, page: 1 });
  },
  [updateParams]
);

/** --------------------------------------------
 * FILTER BY REGION
 * --------------------------------------------- */
const handleRegionChange = useCallback(
  (e) => {
    updateParams({ filterRegion: e.target.value, page: 1 });
  },
  [updateParams]
);

  const { channels: channelOptions, loading: channelLoading } = useChannelOptions();
  const { regions: regionsOptions, loading: regionslLoading } = useRegionsOptions();

  return (
    <div className="w-100 d-flex flex-row justify-content-between align-items-center gap-2">
      <SearchBox onChange={handleSearch} />
      <div className="w-fit d-flex flex-row justify-content-center align-items-center gap-2">
        <FilterDropdown
          onChange={handleChannelChange}
          options={channelOptions}
          loading={channelLoading}
          placeholder="Select Chenal"
        />
        <FilterDropdown
          loading={regionslLoading}
          onChange={handleRegionChange}
          options={regionsOptions}
          placeholder="Select Region"
        />
      </div>
    </div>
  );
}
