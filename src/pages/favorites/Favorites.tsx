import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MovieGrid, {
  MovieGridSkeleton,
} from "../../components/MovieGrid/MovieGrid";
import Notice from "../../components/Notice/Notice";
import { useAuth } from "../../hooks/useAuth";
import type { MovieModel } from "../../models/movieModel";
import { getFavoriteMovies } from "../../service/MovieService";
import styles from "./Favorites.module.css";

export default function Favorites() {
  const { state } = useAuth();
  const userId = state.user?.id;
  const [movies, setMovies] = useState<MovieModel[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    setStatus("loading");
    getFavoriteMovies(userId)
      .then((found) => {
        if (cancelled) return;
        setMovies(found);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [userId, attempt]);

  return (
    <div className={styles.page}>
      <h1>Favorites</h1>

      {status === "loading" && <MovieGridSkeleton count={7} />}

      {status === "error" && (
        <Notice
          title="Your favorites couldn't be loaded"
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
          They're still saved. Check your connection, then try again.
        </Notice>
      )}

      {status === "ready" && movies.length === 0 && (
        <Notice
          title="No favorites yet"
          action={
            <Link to="/" className="btn btn-primary">
              Browse movies
            </Link>
          }
        >
          Open a movie and choose Favorite to keep it here.
        </Notice>
      )}

      {status === "ready" && movies.length > 0 && <MovieGrid movies={movies} />}
    </div>
  );
}
