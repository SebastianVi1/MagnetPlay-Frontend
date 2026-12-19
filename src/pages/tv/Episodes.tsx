import { useState } from "react";
import Icon from "../../components/Icon/Icon";
import Notice from "../../components/Notice/Notice";
import type { TvEpisodeModel } from "../../models/tvShowModel";
import styles from "./Episodes.module.css";

interface EpisodesProps {
  season: number;
  seasonCount: number;
  episodes: TvEpisodeModel[];
  status: "loading" | "ready" | "error";
  playing: TvEpisodeModel | null;
  onSeason: (season: number) => void;
  onPlay: (episode: TvEpisodeModel) => void;
  onRetry: () => void;
}

/** The picture of an episode, under the play icon. */
function Still({ src }: { src: string | null }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className={styles.still}>
      {src && !failed && (
        <img
          src={src}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
      <span className={styles.play}>
        <Icon name="play" />
      </span>
    </span>
  );
}

/** The episodes of one season, and the way to the other seasons. */
export default function Episodes({
  season,
  seasonCount,
  episodes,
  status,
  playing,
  onSeason,
  onPlay,
  onRetry,
}: EpisodesProps) {
  // Shows that TMDB doesn't know have no pictures at all.
  const pictures =
    status !== "ready" || episodes.some((episode) => episode.tmdbStillUrl);
  const list = `${styles.list} ${pictures ? styles.pictures : ""}`;

  const retry = (
    <button type="button" className="btn btn-quiet" onClick={onRetry}>
      Try again
    </button>
  );

  return (
    <section
      className={styles.episodes}
      aria-label="Episodes"
      aria-busy={status === "loading"}
    >
      <div className={styles.header}>
        <h2>Episodes</h2>
        {seasonCount > 1 && (
          <div className={styles.season}>
            <select
              aria-label="Season"
              value={season}
              onChange={(event) => onSeason(Number(event.target.value))}
            >
              {Array.from({ length: seasonCount }, (_, index) => (
                <option key={index} value={index + 1}>
                  Season {index + 1}
                </option>
              ))}
            </select>
            <Icon name="down" size={16} />
          </div>
        )}
      </div>

      {status === "loading" && (
        <>
          <p className="visually-hidden" role="status">
            Looking for the episodes of season {season}
          </p>
          <div className={list} aria-hidden="true">
            {Array.from({ length: 9 }, (_, index) => (
              <div key={index} className={styles.skeleton} />
            ))}
          </div>
        </>
      )}

      {status === "error" && (
        <Notice title={`Season ${season} couldn't be loaded`} action={retry}>
          The sources we search may be slow or unavailable.
        </Notice>
      )}

      {status === "ready" && episodes.length === 0 && (
        <Notice title={`No episodes found for season ${season}`} action={retry}>
          It may not have aired yet, or nobody is sharing its episodes one by
          one.
        </Notice>
      )}

      {status === "ready" && episodes.length > 0 && (
        <ol className={list}>
          {episodes.map((episode) => (
            <li key={episode.id}>
              <button
                type="button"
                className={styles.episode}
                aria-current={episode.id === playing?.id || undefined}
                onClick={() => onPlay(episode)}
              >
                {pictures ? (
                  <Still src={episode.tmdbStillUrl} />
                ) : (
                  <Icon name="play" />
                )}
                <span className={styles.name}>
                  <span className="visually-hidden">Play </span>
                  {episode.name
                    ? `${episode.episode}. ${episode.name}`
                    : `Episode ${episode.episode}`}
                </span>
                <span className={styles.meta}>
                  {episode.quality && <span>{episode.quality}</span>}
                  {episode.size && (
                    <span>{episode.size.replace("iB", "B")}</span>
                  )}
                  <span>
                    {episode.seeders > 0
                      ? `${episode.seeders} sharing`
                      : "Nobody sharing"}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
