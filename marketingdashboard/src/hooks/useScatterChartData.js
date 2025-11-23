// src/hooks/useScatterChartData.js
import { useEffect, useState } from "react";
import { API } from "../services/api";

export function useScatterChartData(params = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
// console.log(data)
  useEffect(() => {
    let mounted = true;

    async function fetchData() {
      setLoading(true);
      try {
        const result = await API.fetchChartBar(params);
        if (mounted) setData(result || []);
      } catch (err) {
        setError(err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchData();
    return () => (mounted = false);
  }, [JSON.stringify(params)]);

  return { data, loading, error };
}
