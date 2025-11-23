// src/hooks/usePaginatedData.js
import { useEffect, useState } from "react";
import { API } from "../services/api";

export function usePaginatedData(initialParams) {
  const [params, setParams] = useState(initialParams);
  const [data, setData] = useState([]);
  const [pageInfo, setPageInfo] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });
  const [loading, setLoading] = useState(false);

  const fetchPaginated = async () => {
    setLoading(true);
    try {
      const result = await API.fetchPaginated(params);
      setData(result.data);
      setPageInfo({
        page: result.page,
        totalPages: result.totalPages,
        total: result.total,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPaginated();
  }, [params]);

  return {
    data,
    loading,
    pageInfo,
    params:params,

    updateParams: (newParams) =>
      setParams((prev) => ({ ...prev, ...newParams })),
  };
}
