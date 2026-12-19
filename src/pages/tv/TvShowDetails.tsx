import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import axios from "axios";
import BillingLine from "../../components/BillingLine/BillingLine";
import Icon from "../../components/Icon/Icon";
import { Poster } from "../../components/movieCard/MovieCard";
import styles from "../../components/movie_details/MovieDetails.module.css";
import Notice from "../../components/Notice/Notice";
import Player from "../../components/Player/Player";
import type { TvEpisodeModel, TvShowModel } from "../../models/tvShowModel";
import { getSeason, getTvShow } from "../../service/TvShowService";
import { backdropSrc, displayTitle } from "../../utils/movie";
import Episodes from "./Episodes";

const streamingUrl =
  import.meta.env.VITE_STREAMING_URL ?? "http://streaming-api:3000";

export default function TvShowDetails() {
  const showId = Number(useParams<{ showId: string }>().showId);
  const [params, setParams] = useSearchParams();

  const [show, setShow] = useState<TvShowModel | null>(null);
  const [problem, setProblem] = useState<"missing" | "failed" | null>(null);
  const [attempt, setAttempt] = useState(0);

  const [episodes, setEpisodes] = useState<TvEpisodeModel[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );
  const [seasonAttempt, setSeasonAttempt] = useState(0);
  const [playing, setPlaying] = useState<TvEpisodeModel | null>(null);

  useEffect(() => {
    let cancelled = false;
    setProblem(null);
    getTvShow(showId)
      .then((found) => {
        if (!cancelled) setShow(found);
      })
      .catch((error) => {
        if (cancelled) return;
        const missing =
          axios.isAxiosError(error) && error.response?.status === 404;
        setProblem(missing ? "missing" : "failed");
      });
    return () => {
      cancelled = true;
    };
  }, [showId, attempt]);

  // TMDB counts seasons that haven't aired; the last one with episodes is
  // the one people come for.
  const latest = Math.max(1, ...(show?.episodes ?? []).map((e) => e.season));
  const seasonCount = Math.max(latest, show?.numberOfSeasons ?? 1);
  const asked = Number(params.get("season"));
  const isSeason = Number.isInteger(asked) && asked >= 1 && asked <= seasonCount;
  const season = isSeason ? asked : latest;
  const loaded = show !== null;

  useEffect(() => {
    if (!loaded) return;
    let cancelled = false;
    setStatus("loading");
    getSeason(showId, season)
      .then((found) => {
        if (cancelled) return;
        setEpisodes(found);
        setStatus("ready");
      })
      .catch((error) => {
        console.error(`Failed to load season ${season}:`, error);
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [showId, season, loaded, seasonAttempt]);

  const play = (episode: TvEpisodeModel) => {
    setPlaying(episode);
    window.scrollTo(0, 0);
  };

  if (problem) {
    return (
      <div className={styles.status}>
        {problem === "missing" ? (
          <Notice
            title="This show isn't in the catalogue"
            action={
              <Link to="/tv" className="btn btn-primary">
                Browse TV shows
              </Link>
            }
          >
            It may have been removed, or the link may be wrong.
          </Notice>
        ) : (
          <Notice
            title="This show couldn't be loaded"
            action={
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setAttempt((count) => count + 1)}
              >
                Try again
              </button>
            }
          >
            The server didn't respond. Check your connection, then try again.
          </Notice>
        )}
      </div>
    );
  }

  if (!show) {
    return (
      <div className={styles.status} role="status">
        Loading show…
      </div>
    );
  }

  const title = displayTitle(show);
  const backdrop = backdropSrc(show);
  const ready = status === "ready" ? episodes : [];
  const playingLabel =
    playing &&
    `Season ${playing.season}, episode ${playing.episode}${
      playing.name ? `: ${playing.name}` : ""
    }`;
  const next =
    playing &&
    ready.find(
      (e) => e.season === playing.season && e.episode > playing.episode
    );

  return (
    <article className={`${styles.page} ${playing ? styles.playing : ""}`}>
      {playing ? (
        <Player
          key={playing.id}
          kind="episode"
          src={`${streamingUrl}/api/torrent/${encodeURIComponent(
            playing.magnetUri
          )}`}
          title={`${title}, ${playingLabel}`}
          onClose={() => setPlaying(null)}
        />
      ) : (
        <div className={styles.art} aria-hidden="true">
          {backdrop && <img src={backdrop} alt="" />}
        </div>
      )}

      <div className={styles.info}>
        <div className={styles.poster}>
          <Poster key={show.id} movie={show} />
        </div>

        <div>
          <h1 className={styles.title}>{title}</h1>
          {playing && (
            <p className={styles.nowPlaying} role="status">
              {playingLabel}
            </p>
          )}
          <BillingLine movie={show} />

          <div className={styles.actions}>
            {!playing && status === "loading" && (
              <button type="button" className="btn btn-primary" disabled>
                <Icon name="play" />
                Play
              </button>
            )}
            {!playing && ready.length > 0 && (
              <button
                type="button"
                className="btn btn-primary"
                aria-label={`Play season ${season}, episode ${ready[0].episode}`}
                onClick={() => play(ready[0])}
              >
                <Icon name="play" />
                Play S{season} E{ready[0].episode}
              </button>
            )}
            {next && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => play(next)}
              >
                <Icon name="next" />
                Play episode {next.episode}
              </button>
            )}
          </div>

          <p className={styles.overview}>
            {show.tmdbOverview || "There's no description for this show."}
          </p>
        </div>
      </div>

      <Episodes
        season={season}
        seasonCount={seasonCount}
        episodes={episodes}
        status={status}
        playing={playing}
        onSeason={(value) =>
          setParams({ season: String(value) }, { replace: true })
        }
        onPlay={play}
        onRetry={() => setSeasonAttempt((count) => count + 1)}
      />
    </article>
  );
}
