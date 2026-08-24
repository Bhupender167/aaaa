import { useEffect, useState } from "react";
import apiClient from "../services/api-client";
import type { MediaResult } from "../types/media";

const useMovieDetails = (id?: string) => {
  const [info, setInfo] = useState<MediaResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchMovie = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await apiClient.get(`/movie/${id}`);
        setInfo(res.data);
      } catch (err) {
        console.error("Movie fetch error", err);
        setError(err instanceof Error ? err.message : "Failed to fetch movie details");
        setInfo(null);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  return { info, loading, error };
};

export default useMovieDetails;
