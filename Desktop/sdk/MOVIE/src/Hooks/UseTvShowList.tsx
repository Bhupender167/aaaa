import { useEffect, useState } from "react";
import apiClient from "../services/api-client";
import type { MediaResult } from "../types/media";

const useTvShowList = () => {
  const [tvShow, setTvShow] = useState<MediaResult[]>();

  const fetchTvShowList = async () => {
    try {
      const res = await apiClient.get("/discover/tv");
      console.log(res.data.results);
      setTvShow(res.data.results);
    } catch (error) {
      console.error("Failed to fetch TV shows", error);
    }
  };

  useEffect(() => {
    fetchTvShowList();
  }, []);

  return { tvShow };
};

export default useTvShowList;