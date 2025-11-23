// src/services/api/index.js

import {
  getAllChannels,
  getAllRegions,
  getPaginatedData,
  getSearchSortedFiltered,
} from "./data.service";
import {
  getBarChartData,
  getRegionDistribution,
  getScatterData,
} from "./transforms";

const APIDelay = 400; // simulate network delay

export const API = {
  async fetchPaginated(params) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getPaginatedData(params));
      }, APIDelay);
    });
  },
  async fetchChannels() {
    return new Promise((resolve) => {
      setTimeout(() => resolve(getAllChannels()), APIDelay);
    });
  },

  async fetchRegions() {
    return new Promise((resolve) => {
      setTimeout(() => resolve(getAllRegions()), APIDelay);
    });
  },

  async fetchProcessed(params) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getSearchSortedFiltered(params));
      }, APIDelay);
    });
  },

  async fetchChartBar(groupBy,metric) {
    return new Promise((resolve) => {
      setTimeout(() => resolve(getBarChartData(groupBy, metric)), APIDelay);
    });
  },

  async fetchChartRegion() {
    return new Promise((resolve) => {
      setTimeout(() => resolve(getRegionDistribution()), APIDelay);
    });
  },

  async fetchChartScatter() {
    return new Promise((resolve) => {
      setTimeout(() => resolve(getScatterData()), APIDelay);
    });
  },
};
