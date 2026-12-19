import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMovies } from "../../service/MovieService";
import { searchTvShows } from "../../service/TvShowService";
import type { TitleModel } from "../../models/titleModel";
import { useDebounce } from "../../hooks/useDebounce";
import Icon from "../Icon/Icon";
import MovieGrid, { MovieGridSkeleton } from "../MovieGrid/MovieGrid";
import Notice from "../Notice/Notice";
import styles from "./Search.module.css";

const kinds = [
  { value: "movies", label: "Movies", search: searchMovies },
  { value: "tv", label: "TV shows", search: searchTvShows },
] as const;

type Status = "idle" | "loading" | "ready" | "error";

export function Search() {
  const [params, setParams] = useSearchParams();
  const [term, setTerm] = useState(params.get("q") ?? "");
  const [kind, setKind] = useState(
    () => kinds.find(({ value }) => value === params.get("type")) ?? kinds[0]
  );
  const [titles, setTitles] = useState<TitleModel[]>([]);
  const [status, setStatus] = useState<Status>(term.trim() ? "loading" : "idle");
  const [attempt, setAttempt] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const query = useDebounce(term, 700).trim();

  // Keep the search in the address, so Back from a title returns to it.
  useEffect(() => {
    const next = new URLSearchParams();
    if (query) next.set("q", query);
    if (kind.value === "tv") next.set("type", kind.value);
    setParams(next, { replace: true });
  }, [query, kind, setParams]);

  useEffect(() => {
    if (!query) {
      setStatus("idle");
      return;
    }
    let cancelled = false;
    setStatus("loading");
    kind
      .search(query)
      .then((found) => {
        if (cancelled) return;
        setTitles(found);
        setStatus("ready");
      })
      .catch((error) => {
        console.error("Search error:", error);
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [query, kind, attempt]);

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
          aria-label="Title"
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

      <div className={styles.kinds} role="group" aria-label="Search in">
        {kinds.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option === kind}
            onClick={() => setKind(option)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {status === "idle" && (
        <Notice title="What do you want to watch?">
          Type a {kind.value === "tv" ? "TV show" : "movie"} title. Results appear
          as you type.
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

      {status === "ready" && titles.length === 0 && (
        <Notice title={`Nothing found for “${query}”`}>
          Check the spelling, or try fewer words from the title.
        </Notice>
      )}

      {status === "ready" && titles.length > 0 && <MovieGrid movies={titles} />}
    </div>
  );
}
