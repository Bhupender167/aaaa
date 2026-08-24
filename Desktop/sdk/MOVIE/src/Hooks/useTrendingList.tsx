import { useEffect, useState, useCallback } from "react";
import apiClient from "../services/api-client";
import type { MediaResult } from "../types/media";

const useTrendingList = (trending: string = "movie") => {
  const [trendingData, setTrendingData] = useState<MediaResult[]>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTrending = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiClient.get(`/trending/${trending}/day`);
      setTrendingData(res.data.results);
    } catch (err) {
      console.error("Failed to fetch trending data", err);
      setError(err instanceof Error ? err.message : "Failed to fetch trending data");
    } finally {
      setLoading(false);
    }
  }, [trending]);

  useEffect(() => {
    fetchTrending();
  }, [fetchTrending]);

  return { trendingData, setTrendingData, loading, error };
};


export default useTrendingList;