import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  getMovieById,
  addToFavorites,
  removeFromFavorites,
  checkIfFavorite,
} from "../../service/MovieService";
import type { MovieModel } from "../../models/movieModel";
import { useAuth } from "../../hooks/useAuth";
import { backdropSrc, displayTitle } from "../../utils/movie";
import BillingLine from "../BillingLine/BillingLine";
import Icon from "../Icon/Icon";
import { Poster } from "../movieCard/MovieCard";
import Notice from "../Notice/Notice";
import Player from "../Player/Player";
import styles from "./MovieDetails.module.css";

const streamingUrl =
  import.meta.env.VITE_STREAMING_URL ?? "http://streaming-api:3000";

export default function MovieDetails() {
  const { movieId } = useParams<{ movieId: string }>();
  const { state } = useAuth();
  const userId = state.user?.id;
  const location = useLocation();
  const navigate = useNavigate();

  const [movie, setMovie] = useState<MovieModel | null>(null);
  const [problem, setProblem] = useState<"missing" | "failed" | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [playing, setPlaying] = useState(location.state?.play === true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [savingFavorite, setSavingFavorite] = useState(false);
  const [favoriteError, setFavoriteError] = useState(false);

  // Play was asked for once; reloading the page shouldn't start the stream.
  useEffect(() => {
    if (location.state?.play) navigate(".", { replace: true, state: null });
  }, [location.state, navigate]);

  useEffect(() => {
    let cancelled = false;
    setProblem(null);

    getMovieById(Number(movieId))
      .then((found) => {
        if (!cancelled) setMovie(found);
      })
      .catch((error) => {
        if (cancelled) return;
        const missing =
          axios.isAxiosError(error) && error.response?.status === 404;
        setProblem(missing ? "missing" : "failed");
      });

    if (userId) {
      checkIfFavorite(userId, Number(movieId)).then((favorite) => {
        if (!cancelled) setIsFavorite(favorite);
      });
    }

    return () => {
      cancelled = true;
    };
  }, [movieId, userId, attempt]);

  const toggleFavorite = async () => {
    if (!userId || !movie) return;
    setSavingFavorite(true);
    setFavoriteError(false);
    try {
      if (isFavorite) await removeFromFavorites(userId, movie.id);
      else await addToFavorites(userId, movie.id);
      setIsFavorite(!isFavorite);
    } catch {
      setFavoriteError(true);
    } finally {
      setSavingFavorite(false);
    }
  };

  if (problem) {
    return (
      <div className={styles.status}>
        {problem === "missing" ? (
          <Notice
            title="This movie isn't in the catalogue"
            action={
              <Link to="/" className="btn btn-primary">
                Go to Home
              </Link>
            }
          >
            It may have been removed, or the link may be wrong.
          </Notice>
        ) : (
          <Notice
            title="This movie couldn't be loaded"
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

  if (!movie) {
    return (
      <div className={styles.status} role="status">
        Loading movie…
      </div>
    );
  }

  const title = displayTitle(movie);
  const backdrop = backdropSrc(movie);
  const overview = movie.tmdbOverview ?? movie.description;

  return (
    <article className={`${styles.page} ${playing ? styles.playing : ""}`}>
      {playing ? (
        <Player
          src={`${streamingUrl}/api/torrent/${encodeURIComponent(
            movie.magnetUri
          )}`}
          title={title}
          onClose={() => setPlaying(false)}
        />
      ) : (
        <div className={styles.art} aria-hidden="true">
          {backdrop && <img src={backdrop} alt="" />}
        </div>
      )}

      <div className={styles.info}>
        <div className={styles.poster}>
          <Poster key={movie.id} movie={movie} />
        </div>

        <div>
          <h1 className={styles.title}>{title}</h1>
          <BillingLine movie={movie} />

          <div className={styles.actions}>
            {!playing && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setPlaying(true);
                  window.scrollTo(0, 0);
                }}
              >
                <Icon name="play" />
                Play
              </button>
            )}
            <button
              type="button"
              className={`btn btn-quiet ${styles.favorite}`}
              aria-pressed={isFavorite}
              disabled={savingFavorite}
              onClick={toggleFavorite}
            >
              <Icon name="heart" filled={isFavorite} />
              Favorite
            </button>
          </div>
          {favoriteError && (
            <p className={styles.error} role="alert">
              Your favorites weren't updated. Try again.
            </p>
          )}

          <p className={styles.overview}>
            {overview || "There's no description for this movie."}
          </p>
        </div>
      </div>
    </article>
  );
}
