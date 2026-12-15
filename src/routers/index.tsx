import type { ReactNode } from "react";
import type { RouteObject } from "react-router-dom";
import MainLayout from "../components/MainLayout/MainLayout";
import PrivateRoute from "../components/PrivateRoute/PrivateRoute";
import Home from "../pages/Home/Home";
import Movies from "../pages/Movies/Movies";
import MoviesDetail from "../pages/MoviesDetail/MoviesDetail";
import AddMovies from "../pages/AddMovies/AddMovies";
import EditMovies from "../pages/EditMovies/EditMovies";
import TmdbDetail from "../pages/TmdbDetail/TmdbDetail";
import Wishlist from "../pages/Wishlist/Wishlist";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import NotFound from "../pages/NotFound/NotFound";

const privateRoute = (element: ReactNode) => <PrivateRoute>{element}</PrivateRoute>;

export const ROUTES: RouteObject[] = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: privateRoute(<Home />) },
      { path: "movies", element: privateRoute(<Movies />) },
      { path: "movies/:id", element: privateRoute(<MoviesDetail />) },
      { path: "add-movies", element: privateRoute(<AddMovies />) },
      { path: "edit-movies/:id", element: privateRoute(<EditMovies />) },
      { path: "tmdb/:id", element: privateRoute(<TmdbDetail />) },
      { path: "wishlist", element: privateRoute(<Wishlist />) },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
