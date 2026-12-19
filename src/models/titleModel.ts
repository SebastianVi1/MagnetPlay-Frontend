/** What cards, shelves and the feature show: a movie or a TV show. */
export type TitleModel = {
  id: number;
  name: string;
  /** Set by TvShowService. Movies come without it. */
  kind?: "tv";
  genres?: string[] | null;
  tmdbPosterUrl?: string;
  tmdbBackdropUrl?: string;
  tmdbRating?: number | null;
  tmdbOverview?: string | null;
  releaseDate?: string | null;

  // Only movies
  description?: string;
  posterUri?: string;
  screenshot?: string[];
  runtime?: number;

  // Only TV shows
  numberOfSeasons?: number | null;
};
