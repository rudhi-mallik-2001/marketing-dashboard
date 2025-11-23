import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchMarketingData } from "../../services/api/data.service";

export const loadChannels = createAsyncThunk(
  "channels/load",
  async (params) => {
    return fetchMarketingData(params);
  }
);

const channelsSlice = createSlice({
  name: "channels",
  initialState: {
    data: [],
    totalPages: 1,
    totalItems: 0,
    page: 1,
    limit: 50,
    filters: {},
    search: "",
    sort: { field: null, direction: "asc" },
    loading: false,
  },
  reducers: {
    setPage: (state, action) => { state.page = action.payload; },
    setSearch: (state, action) => { state.search = action.payload; },
    setFilters: (state, action) => { state.filters = action.payload; },
    setSort: (state, action) => { state.sort = action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadChannels.pending, (state) => { state.loading = true; })
      .addCase(loadChannels.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.totalPages = action.payload.totalPages;
        state.totalItems = action.payload.totalItems;
      });
  }
});

export const { setPage, setSearch, setFilters, setSort } = channelsSlice.actions;
export default channelsSlice.reducer;
