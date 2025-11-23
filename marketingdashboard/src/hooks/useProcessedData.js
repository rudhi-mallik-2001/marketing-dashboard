// src/hooks/useProcessedData.js
import { useEffect, useState } from "react";
import { API } from "../services/api";

export function useProcessedData(params) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProcessed = async () => {
    setLoading(true);
    try {
      const result = await API.fetchProcessed(params);
      setData(result);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProcessed();
  }, [params]);

  return { data, loading };
}
