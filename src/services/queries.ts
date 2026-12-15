import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { moviesApi, usersApi } from "./api/api";
import { getTmdbMovie, getTrending, hasTmdbKey } from "./api/tmdb";
import type { Movie, MovieInput } from "../types";

export const queryKeys = {
  movies: ["movies"] as const,
  movie: (id: string) => ["movies", id] as const,
  trending: ["tmdb", "trending"] as const,
  tmdbMovie: (id: string) => ["tmdb", "movie", id] as const,
  user: (id: string) => ["users", id] as const,
};

export const useUser = (id: string | undefined) =>
  useQuery({
    queryKey: queryKeys.user(id ?? ""),
    queryFn: () => usersApi.get(id ?? ""),
    enabled: Boolean(id),
    staleTime: Infinity,
  });

export const useMovies = () =>
  useQuery({ queryKey: queryKeys.movies, queryFn: moviesApi.list });

export const useMovie = (id: string) =>
  useQuery({
    queryKey: queryKeys.movie(id),
    queryFn: () => moviesApi.get(id),
    enabled: Boolean(id),
  });

export const useTrending = () =>
  useQuery({
    queryKey: queryKeys.trending,
    queryFn: getTrending,
    enabled: hasTmdbKey,
    staleTime: 30 * 60_000,
  });

export const useTmdbMovie = (id: string) =>
  useQuery({
    queryKey: queryKeys.tmdbMovie(id),
    queryFn: () => getTmdbMovie(id),
    enabled: hasTmdbKey && Boolean(id),
    staleTime: 30 * 60_000,
  });

export function useCreateMovie() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: MovieInput) => moviesApi.create(input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.movies }),
  });
}

export function useUpdateMovie(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: MovieInput) => moviesApi.update(id, input),
    onSuccess: (movie) => {
      queryClient.setQueryData(queryKeys.movie(id), movie);
      return queryClient.invalidateQueries({ queryKey: queryKeys.movies });
    },
  });
}

export function useDeleteMovie() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => moviesApi.remove(id),
    onSuccess: (_, id) => {
      queryClient.setQueryData<Movie[]>(queryKeys.movies, (old) =>
        old?.filter((movie) => movie.id !== id)
      );
      queryClient.removeQueries({ queryKey: queryKeys.movie(id), exact: true });
    },
  });
}
