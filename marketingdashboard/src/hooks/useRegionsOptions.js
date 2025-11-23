// useRegionsOptions.js
import { useEffect, useState } from "react";
import { API } from "../services/api";

export function useRegionsOptions() {
  const [regions, setRegions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const result = await API.fetchRegions({});   // returns full filtered data
        setRegions(result);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return { regions, loading };
}
