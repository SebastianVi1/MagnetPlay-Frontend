import Layout from "../components/Layout/Layout";
import About from "../pages/about/About";
import Home from "../pages/home/Home";
import Login from "../pages/login/Login";

import type { ReactNode } from "react";
import Register from "../pages/register/Register";
import Favorites from "../pages/favorites/Favorites";
import MovieDetails from "../components/movie_details/MovieDetails";
import { Search } from "../components/Search/Search";

export interface AppRoute {
  path: string;
  element: ReactNode;
  title?: string;
  requiresAuth?: boolean;
  showNav?: boolean;
}

export const routes: AppRoute[] = [
  {
    path: "/",
    element: (
      <Layout fullBleed>
        <Home />
      </Layout>
    ),
    title: "Home",
  },
  {
    path: "/login",
    element: (
      <Layout showNav={false}>
        <Login />
      </Layout>
    ),
    title: "Login",
  },
  {
    path: "/register",
    element: (
      <Layout showNav={false}>
        <Register></Register>
      </Layout>
    ),
    title: "Register",
  },
  {
    path: "/favorites",
    element: (
      <Layout>
        <Favorites />
      </Layout>
    ),
    title: "Favorites",
  },
  {
    path: "/search",
    element: (
      <Layout>
        <Search />
      </Layout>
    ),
    title: "Search",
  },
  {
    path: "/about",
    element: (
      <Layout>
        <About />
      </Layout>
    ),
    title: "About",
  },
  {
    path: "/movie/:movieId",
    element: (
      <Layout fullBleed>
        <MovieDetails />
      </Layout>
    ),
    title: "Details",
  },
];

export default routes;
