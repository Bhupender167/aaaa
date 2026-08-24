export interface Genre {
  id: number;
  name: string;
}

export interface MediaResult {
  id: number;
  title?: string;
  name?: string;
  overview?: string;
  backdrop_path?: string;
  poster_path?: string;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  genres?: Genre[];
  media_type?: "movie" | "tv" | "person";
}

export interface Season {
  season_number: number;
  episode_count: number;
  poster_path?: string;
  name?: string;
}

export interface TvInfo extends MediaResult {
  number_of_seasons: number;
  number_of_episodes: number;
  seasons: Season[];
}

export interface MovieInfo extends MediaResult {
  runtime?: number;
  tagline?: string;
}
