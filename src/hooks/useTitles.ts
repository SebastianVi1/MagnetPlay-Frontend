import { useCallback, useEffect, useState } from "react";
import type { TitleModel } from "../models/titleModel";
import { getCachedMovies, loadMoviesByCategory } from "../service/MovieService";
import { getCachedTvShows, loadTvShows } from "../service/TvShowService";

type Category = "recent" | "trending" | "all";

export interface TitleList {
  titles: TitleModel[];
  status: "loading" | "ready" | "error";
  retry: () => void;
}

export function useMovies(category: Category): TitleList {
  return useTitles(category, getCachedMovies, loadMoviesByCategory);
}

export function useTvShows(category: Category): TitleList {
  return useTitles(category, getCachedTvShows, loadTvShows);
}

/** One catalogue list. Cached lists are there on the first render. */
function useTitles(
  category: Category,
  getCached: (category: Category) => TitleModel[] | null,
  load: (category: Category) => Promise<TitleModel[]>
): TitleList {
  const [titles, setTitles] = useState<TitleModel[]>(
    () => getCached(category) ?? []
  );
  const [status, setStatus] = useState<TitleList["status"]>(() =>
    getCached(category) ? "ready" : "loading"
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    load(category)
      .then((data) => {
        if (cancelled) return;
        setTitles(Array.isArray(data) ? data : []);
        setStatus("ready");
      })
      .catch((error) => {
        console.error(`Failed to load ${category}:`, error);
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [category, load, attempt]);

  const retry = useCallback(() => {
    setStatus("loading");
    setAttempt((count) => count + 1);
  }, []);

  return { titles, status, retry };
}
