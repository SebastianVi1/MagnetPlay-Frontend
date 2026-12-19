import type { TitleModel } from "../models/titleModel";

const YEAR_AT_END = /^(.+?)\s+((?:19|20)\d{2})$/;

export function detailsPath(movie: TitleModel): string {
  return movie.kind === "tv" ? `/tv/${movie.id}` : `/movie/${movie.id}`;
}

/** Torrent names end in the year, and sometimes keep the release tags too. */
function cleanName(movie: TitleModel): string {
  return movie.name.replace(/\s+\d{3,4}p\b.*$/i, "").trim();
}

export function releaseYear(movie: TitleModel): string | null {
  if (movie.releaseDate) return movie.releaseDate.slice(0, 4);
  return cleanName(movie).match(YEAR_AT_END)?.[2] ?? null;
}

/** The title without its year, unless the number is part of the title. */
export function displayTitle(movie: TitleModel): string {
  const name = cleanName(movie);
  const match = name.match(YEAR_AT_END);
  if (!match) return name;
  const distance = Math.abs(Number(match[2]) - Number(releaseYear(movie)));
  return distance <= 1 ? match[1] : name;
}

export function formatRuntime(minutes?: number | null): string | null {
  if (!minutes || minutes <= 0) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h && `${h}h`, m && `${m}m`].filter(Boolean).join(" ");
}

export function formatSeasons(count?: number | null): string | null {
  if (!count) return null;
  return count === 1 ? "1 season" : `${count} seasons`;
}

export function formatRating(rating?: number | null): string | null {
  return rating && rating > 0 ? rating.toFixed(1) : null;
}

/** TMDB serves each image at several widths; the API stores the largest. */
export function backdropSrc(movie: TitleModel): string | undefined {
  return (
    movie.tmdbBackdropUrl?.replace("/t/p/original/", "/t/p/w1280/") ??
    movie.screenshot?.[0]
  );
}

export function posterSources(movie: TitleModel): string[] {
  return [movie.tmdbPosterUrl, movie.posterUri].filter(
    (src): src is string => !!src
  );
}
