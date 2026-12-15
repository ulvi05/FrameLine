import type { GENRES } from "./config/constants";

export type Genre = (typeof GENRES)[number];

export interface Movie {
  id: string;
  title: string;
  genre: Genre;
  artist: string;
  year: number;
  coverImg: string;
  overview?: string;
}

export type MovieInput = Omit<Movie, "id">;

export type Role = "admin" | "client";

export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  role: Role;
  basket?: unknown[];
}

export interface AuthSession {
  userId: string;
  role: Role;
}

export interface TmdbMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  vote_average: number;
}

export interface TmdbMovieDetail extends TmdbMovie {
  tagline?: string;
  runtime?: number | null;
  genres: { id: number; name: string }[];
  videos?: { results: { key: string; site: string; type: string }[] };
  credits?: { cast: { id: number; name: string }[] };
}
