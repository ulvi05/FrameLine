import axios from "axios";
import type { TmdbMovie, TmdbMovieDetail } from "../../types";

const TMDB_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const hasTmdbKey = Boolean(TMDB_KEY);

const isBearerToken = TMDB_KEY?.startsWith("eyJ") ?? false;

const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: isBearerToken ? { Authorization: `Bearer ${TMDB_KEY}` } : {},
  params: isBearerToken ? {} : { api_key: TMDB_KEY },
});

export const tmdbImage = (
  path: string | null | undefined,
  size: "w342" | "w500" | "original" = "w500"
) => (path ? `https://image.tmdb.org/t/p/${size}${path}` : null);

export async function getTrending() {
  const res = await tmdb.get<{ results: TmdbMovie[] }>("/trending/movie/week");
  return res.data.results;
}

export async function getTmdbMovie(id: string) {
  const res = await tmdb.get<TmdbMovieDetail>(`/movie/${id}`, {
    params: { append_to_response: "videos,credits" },
  });
  return res.data;
}
