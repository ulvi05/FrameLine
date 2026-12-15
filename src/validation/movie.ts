import { z } from "zod";
import { GENRES } from "../config/constants";

const maxYear = new Date().getFullYear() + 5;

export const movieSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters"),
  artist: z
    .string()
    .trim()
    .min(2, "Artist must be at least 2 characters")
    .max(25, "Artist must be at most 25 characters"),
  year: z
    .number({ error: "Enter a valid year" })
    .int("Enter a valid year")
    .min(1900, "Year must be 1900 or later")
    .max(maxYear, `Year must be ${maxYear} or earlier`),
  genre: z.enum(GENRES, { error: "Select a genre" }),
  coverImg: z.url("Enter a valid image URL"),
  overview: z.string().trim().max(500, "Overview must be at most 500 characters").optional(),
});

export type MovieFormValues = z.infer<typeof movieSchema>;
