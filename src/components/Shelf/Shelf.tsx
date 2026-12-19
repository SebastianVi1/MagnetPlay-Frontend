import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "../Icon/Icon";
import MovieCard, { MovieCardSkeleton } from "../movieCard/MovieCard";
import type { TitleModel } from "../../models/titleModel";
import styles from "./Shelf.module.css";

interface ShelfProps {
  title: string;
  movies: TitleModel[];
  loading?: boolean;
}

/** A titled row of posters that scrolls sideways. */
export default function Shelf({ title, movies, loading = false }: ShelfProps) {
  const row = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const updateEdges = useCallback(() => {
    const el = row.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges, movies]);

  const scroll = (direction: 1 | -1) => {
    const el = row.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollBy({
      left: direction * el.clientWidth * 0.8,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section aria-label={title} aria-busy={loading}>
      <div className={styles.header}>
        <h2>{title}</h2>
        {!(edges.start && edges.end) && (
          <div className={styles.arrows}>
            <button
              type="button"
              aria-label={`Scroll ${title} back`}
              disabled={edges.start}
              onClick={() => scroll(-1)}
            >
              <Icon name="previous" />
            </button>
            <button
              type="button"
              aria-label={`Scroll ${title} forward`}
              disabled={edges.end}
              onClick={() => scroll(1)}
            >
              <Icon name="next" />
            </button>
          </div>
        )}
      </div>
      <ul className={styles.row} ref={row} onScroll={updateEdges}>
        {loading
          ? Array.from({ length: 10 }, (_, index) => (
              <li key={index}>
                <MovieCardSkeleton />
              </li>
            ))
          : movies.map((movie) => (
              <li key={movie.id}>
                <MovieCard movie={movie} />
              </li>
            ))}
      </ul>
    </section>
  );
}
