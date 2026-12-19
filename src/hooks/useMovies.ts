import { useCallback, useEffect, useState } from "react";
import type { MovieModel } from "../models/movieModel";
import { getCachedMovies, loadMoviesByCategory } from "../service/MovieService";

type Status = "loading" | "ready" | "error";

/** One catalogue list. Cached lists are there on the first render. */
export function useMovies(category: "recent" | "trending" | "all") {
  const [movies, setMovies] = useState<MovieModel[]>(
    () => getCachedMovies(category) ?? []
  );
  const [status, setStatus] = useState<Status>(() =>
    getCachedMovies(category) ? "ready" : "loading"
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    loadMoviesByCategory(category)
      .then((data) => {
        if (cancelled) return;
        setMovies(Array.isArray(data) ? data : []);
        setStatus("ready");
      })
      .catch((error) => {
        console.error(`Failed to load ${category}:`, error);
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [category, attempt]);

  const retry = useCallback(() => {
    setStatus("loading");
    setAttempt((count) => count + 1);
  }, []);

  return { movies, status, retry };
}
