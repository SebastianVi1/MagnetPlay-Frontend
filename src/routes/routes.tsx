import { Link } from "react-router-dom";
import Layout from "../components/Layout/Layout";
import About from "../pages/about/About";
import Home from "../pages/home/Home";
import TvShowDetails from "../pages/tv/TvShowDetails";
import TvShows from "../pages/tv/TvShows";
import Login from "../pages/login/Login";

import type { ReactNode } from "react";
import Register from "../pages/register/Register";
import Favorites from "../pages/favorites/Favorites";
import MovieDetails from "../components/movie_details/MovieDetails";
import RequireAuth from "../components/RequireAuth/RequireAuth";
import Notice from "../components/Notice/Notice";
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
    path: "/tv",
    element: (
      <Layout fullBleed>
        <TvShows />
      </Layout>
    ),
    title: "TV shows",
  },
  {
    path: "/tv/:showId",
    element: (
      <Layout fullBleed>
        <RequireAuth>
          <TvShowDetails />
        </RequireAuth>
      </Layout>
    ),
    title: "Details",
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
        <Register />
      </Layout>
    ),
    title: "Register",
  },
  {
    path: "/favorites",
    element: (
      <Layout>
        <RequireAuth>
          <Favorites />
        </RequireAuth>
      </Layout>
    ),
    title: "Favorites",
  },
  {
    path: "/search",
    element: (
      <Layout>
        <RequireAuth>
          <Search />
        </RequireAuth>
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
        <RequireAuth>
          <MovieDetails />
        </RequireAuth>
      </Layout>
    ),
    title: "Details",
  },
  {
    path: "*",
    element: (
      <Layout>
        <div style={{ padding: "40px var(--gutter)" }}>
          <Notice
            title="There's no page here"
            action={
              <Link to="/" className="btn btn-primary">
                Go to Home
              </Link>
            }
          >
            The link may be wrong or out of date.
          </Notice>
        </div>
      </Layout>
    ),
    title: "Not found",
  },
];

export default routes;
