import axios from "axios";
import type { TvEpisodeModel, TvShowModel } from "../models/tvShowModel";
import { movieCache } from "../utils/cache";
import { apiPath } from "./MovieService";

type Category = "recent" | "trending" | "all";

// The server asks every site for the season, and waits up to 30 s for a slow one.
const SEASON_TIMEOUT = 35_000;

async function fetchTvShows(path: string, params?: { name: string }) {
  const { data } = await axios.get<TvShowModel[]>(apiPath(path), { params });
  if (!Array.isArray(data)) throw new Error("Unexpected TV shows response");
  return data.map((show): TvShowModel => ({ ...show, kind: "tv" }));
}

export function getCachedTvShows(category: Category): TvShowModel[] | null {
  return movieCache.get<TvShowModel[]>(`tv_${category}`);
}

export async function loadTvShows(category: Category): Promise<TvShowModel[]> {
  const cached = getCachedTvShows(category);
  if (cached) return cached;

  const shows = await fetchTvShows(
    category === "all" ? "/api/tvshows" : `/api/tvshows/${category}`
  );
  movieCache.set(`tv_${category}`, shows);
  return shows;
}

export function searchTvShows(name: string): Promise<TvShowModel[]> {
  return fetchTvShows("/api/tvshows/search", { name });
}

export async function getTvShow(id: number): Promise<TvShowModel> {
  const { data } = await axios.get<TvShowModel>(apiPath(`/api/tvshows/${id}`));
  return { ...data, kind: "tv" };
}

export async function getSeason(
  showId: number,
  season: number
): Promise<TvEpisodeModel[]> {
  const key = `tv_${showId}_season_${season}`;
  const cached = movieCache.get<TvEpisodeModel[]>(key);
  if (cached) return cached;

  const { data } = await axios.get<TvEpisodeModel[]>(
    apiPath(`/api/tvshows/${showId}/seasons/${season}`),
    { timeout: SEASON_TIMEOUT }
  );
  if (!Array.isArray(data)) throw new Error("Unexpected season response");
  // An empty season isn't kept, so that trying again looks for it again.
  if (data.length > 0) movieCache.set(key, data);
  return data;
}
