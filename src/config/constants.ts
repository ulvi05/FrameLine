export const BASE_URL =
  import.meta.env.VITE_API_URL ?? "https://movies-json-server-weld.vercel.app";

export const GENRES = [
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Fantasy",
  "Historical",
  "Crime",
  "Science Fiction",
  "Horror",
  "Thriller",
] as const;
