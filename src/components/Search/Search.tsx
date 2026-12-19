import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMovies } from "../../service/MovieService";
import type { MovieModel } from "../../models/movieModel";
import { useDebounce } from "../../hooks/useDebounce";
import Icon from "../Icon/Icon";
import MovieGrid, { MovieGridSkeleton } from "../MovieGrid/MovieGrid";
import Notice from "../Notice/Notice";
import styles from "./Search.module.css";

type Status = "idle" | "loading" | "ready" | "error";

export function Search() {
  const [params, setParams] = useSearchParams();
  const [term, setTerm] = useState(params.get("q") ?? "");
  const [movies, setMovies] = useState<MovieModel[]>([]);
  const [status, setStatus] = useState<Status>(term.trim() ? "loading" : "idle");
  const [attempt, setAttempt] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const query = useDebounce(term, 700).trim();

  // Keep the search in the address, so Back from a movie returns to it.
  useEffect(() => {
    setParams(query ? { q: query } : {}, { replace: true });
  }, [query, setParams]);

  useEffect(() => {
    if (!query) {
      setStatus("idle");
      return;
    }
    let cancelled = false;
    setStatus("loading");
    searchMovies(query)
      .then((found) => {
        if (cancelled) return;
        setMovies(found);
        setStatus("ready");
      })
      .catch((error) => {
        console.error("Search error:", error);
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [query, attempt]);

  const clear = () => {
    setTerm("");
    input.current?.focus();
  };

  return (
    <div className={styles.page}>
      <h1 className="visually-hidden">Search</h1>
      <div className={styles.field} role="search">
        <Icon name="search" size={24} />
        <input
          ref={input}
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          autoFocus
          aria-label="Movie title"
          placeholder="Search by title"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
        />
        {term && (
          <button
            type="button"
            className={styles.clear}
            aria-label="Clear search"
            onClick={clear}
          >
            <Icon name="close" />
          </button>
        )}
      </div>

      {status === "idle" && (
        <Notice title="What do you want to watch?">
          Type a movie title. Results appear as you type.
        </Notice>
      )}

      {status === "loading" && (
        <>
          <p className="visually-hidden" role="status">
            Searching for {query}
          </p>
          <MovieGridSkeleton count={7} />
        </>
      )}

      {status === "error" && (
        <Notice
          title="The search didn't finish"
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
          The sources we search may be slow or unavailable.
        </Notice>
      )}

      {status === "ready" && movies.length === 0 && (
        <Notice title={`Nothing found for “${query}”`}>
          Check the spelling, or try fewer words from the title.
        </Notice>
      )}

      {status === "ready" && movies.length > 0 && <MovieGrid movies={movies} />}
    </div>
  );
}
