import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import type { TitleModel } from "../../models/titleModel";
import {
  detailsPath,
  displayTitle,
  formatRating,
  posterSources,
  releaseYear,
} from "../../utils/movie";
import styles from "./Movie.module.css";

/** Poster that falls back to the torrent site's image, then to the title. */
export function Poster({ movie }: { movie: TitleModel }) {
  const [failed, setFailed] = useState(0);
  const src = posterSources(movie)[failed];

  return (
    <div className={styles.poster}>
      {src ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          onError={() => setFailed((count) => count + 1)}
        />
      ) : (
        <span className={styles.fallback} aria-hidden="true">
          {displayTitle(movie)}
        </span>
      )}
    </div>
  );
}

export default function MovieCard({ movie }: { movie: TitleModel }) {
  const year = releaseYear(movie);
  const rating = formatRating(movie.tmdbRating);

  return (
    <Link to={detailsPath(movie)} className={styles.card}>
      <Poster movie={movie} />
      <h3 className={styles.title}>
        {displayTitle(movie)}
      </h3>
      <p className={styles.meta}>
        {year && <span>{year}</span>}
        {rating && (
          <span className={styles.rating}>
            <Icon name="star" size={12} />
            <span className="visually-hidden">Rated</span>
            {rating}
          </span>
        )}
      </p>
    </Link>
  );
}

export function MovieCardSkeleton() {
  return (
    <div className={styles.skeleton} aria-hidden="true">
      <div className={styles.poster} />
      <div className={styles.skeletonLine} />
    </div>
  );
}
