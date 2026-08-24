import { useEffect, useState } from "react";
import apiClient from "../services/api-client";
import type { MediaResult } from "../types/media";

const useMovieList = (genre?: number | null) => {
  const [movieList, setMovieList] = useState<MediaResult[]>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

    const fetchMovieList = async () => {
        setLoading(true);
        setError(null);
        try{
           const res = await apiClient.get('/discover/movie',{
             params:{
                with_genres: genre,
            }
           })

           setMovieList(res.data.results)
           console.log(res.data.results)
        }
        catch(error){
            console.error("Failed to fetch movie list", error);
            setError(error instanceof Error ? error.message : "Failed to fetch movies");
            setMovieList([]);
        }
        finally {
            setLoading(false);
        }
    }
    useEffect(()=>{
        fetchMovieList()
    },[genre])

    return{
        movieList,
        loading,
        error
    }

}

export default useMovieList;