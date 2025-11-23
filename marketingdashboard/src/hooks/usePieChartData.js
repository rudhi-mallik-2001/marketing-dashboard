// src/hooks/usePieChartData.js
import { useEffect, useState } from "react";
import { API } from "../services/api";

export function usePieChartData(metric = "pie") {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function fetchData() {
      setLoading(true);
      try {
        const result = await API.fetchChartRegion(metric);
        if (mounted) setData(result || []);
      } catch (err) {
        setError(err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchData();
    return () => (mounted = false);
  }, [metric]);

  return { data, loading, error };
}
