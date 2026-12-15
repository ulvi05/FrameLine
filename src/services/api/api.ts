import axios from "axios";
import { BASE_URL } from "../../config/constants";
import type { Movie, MovieInput, User } from "../../types";

const api = axios.create({ baseURL: BASE_URL });

export const moviesApi = {
  list: async () => (await api.get<Movie[]>("/movies")).data,
  get: async (id: string) => (await api.get<Movie>(`/movies/${id}`)).data,
  create: async (input: MovieInput) =>
    (await api.post<Movie>("/movies", input)).data,
  update: async (id: string, input: MovieInput) =>
    (await api.patch<Movie>(`/movies/${id}`, input)).data,
  remove: async (id: string) => {
    await api.delete(`/movies/${id}`);
  },
};

export const usersApi = {
  get: async (id: string) => (await api.get<User>(`/users/${id}`)).data,
  findByEmail: async (email: string): Promise<User | undefined> =>
    (await api.get<User[]>("/users", { params: { email } })).data[0],
  findByUsername: async (username: string): Promise<User | undefined> =>
    (await api.get<User[]>("/users", { params: { username } })).data[0],
  create: async (input: Omit<User, "id">) =>
    (await api.post<User>("/users", input)).data,
};
