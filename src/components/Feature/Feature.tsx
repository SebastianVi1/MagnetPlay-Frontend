import { useState } from "react";
import { Link } from "react-router-dom";
import BillingLine from "../BillingLine/BillingLine";
import Icon from "../Icon/Icon";
import type { MovieModel } from "../../models/movieModel";
import {
  backdropSrc,
  displayTitle,
  formatRuntime,
  releaseYear,
} from "../../utils/movie";
import styles from "./Feature.module.css";

/**
 * The opening of the home page: one movie at full size beside a short list.
 * Pointing at or tabbing to a title in the list puts it on the big picture.
 */
export default function Feature({ movies }: { movies: MovieModel[] }) {
  const [currentId, setCurrentId] = useState(movies[0].id);
  const current = movies.find((movie) => movie.id === currentId) ?? movies[0];
  const overview = current.tmdbOverview ?? current.description;

  return (
    <section className={styles.feature} aria-label="Trending now">
      <div className={styles.art} aria-hidden="true">
        {movies.map((movie) => (
          <img
            key={movie.id}
            src={backdropSrc(movie)}
            alt=""
            loading={movie === movies[0] ? "eager" : "lazy"}
            className={movie === current ? styles.shown : undefined}
          />
        ))}
      </div>

      <div className={styles.lead}>
        <h1 className={styles.title}>{displayTitle(current)}</h1>
        <BillingLine movie={current} />
        {overview && <p className={styles.overview}>{overview}</p>}
        <div className={styles.actions}>
          <Link
            to={`/movie/${current.id}`}
            state={{ play: true }}
            className="btn btn-primary"
          >
            <Icon name="play" />
            Play
          </Link>
          <Link to={`/movie/${current.id}`} className="btn btn-quiet">
            Details
          </Link>
        </div>
      </div>

      <div className={styles.programme}>
        <h2>Trending now</h2>
        <ul>
          {movies.map((movie) => (
            <li key={movie.id}>
              <Link
                to={`/movie/${movie.id}`}
                className={`${styles.entry} ${
                  movie === current ? styles.current : ""
                }`}
                onMouseEnter={() => setCurrentId(movie.id)}
                onFocus={() => setCurrentId(movie.id)}
              >
                <span className={styles.entryTitle}>{displayTitle(movie)}</span>
                <span className={styles.entryMeta}>
                  <span>{releaseYear(movie)}</span>
                  <span>{formatRuntime(movie.runtime)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FeatureSkeleton() {
  return (
    <div
      className={`${styles.feature} ${styles.placeholder}`}
      aria-busy="true"
      aria-label="Loading trending movies"
    />
  );
}
