export const BASE_URL =
  import.meta.env.VITE_API_URL ?? "https://movies-json-server-weld.vercel.app";

const demoEmail = import.meta.env.VITE_DEMO_EMAIL;
const demoPassword = import.meta.env.VITE_DEMO_PASSWORD;

export const DEMO_ACCOUNT =
  demoEmail && demoPassword ? { email: demoEmail, password: demoPassword } : null;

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
