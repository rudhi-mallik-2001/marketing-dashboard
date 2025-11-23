// useChannelOptions.js
import { useEffect, useState } from "react";
import { API } from "../services/api";

export function useChannelOptions() {
  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const result = await API.fetchChannels({});   // returns full filtered data
        setChannels(result);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return { channels, loading };
}
