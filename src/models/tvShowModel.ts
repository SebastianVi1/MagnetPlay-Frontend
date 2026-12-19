import type { TitleModel } from "./titleModel";

export type TvEpisodeModel = {
  id: number;
  season: number;
  episode: number;
  name: string | null;
  tmdbStillUrl: string | null;
  magnetUri: string;
  quality: string | null;
  codec: string | null;
  size: string | null;
  seeders: number;
  date: string | null;
};

export type TvShowModel = TitleModel & {
  kind: "tv";
  /** The episodes found so far. Lists of shows come without them. */
  episodes?: TvEpisodeModel[];
};
