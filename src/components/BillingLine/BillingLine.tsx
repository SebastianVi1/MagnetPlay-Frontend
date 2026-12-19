import Icon from "../Icon/Icon";
import type { MovieModel } from "../../models/movieModel";
import { formatRating, formatRuntime, releaseYear } from "../../utils/movie";
import styles from "./BillingLine.module.css";

/** Year, running time, rating and genres, leaving out whatever is unknown. */
export default function BillingLine({ movie }: { movie: MovieModel }) {
  const year = releaseYear(movie);
  const runtime = formatRuntime(movie.runtime);
  const rating = formatRating(movie.tmdbRating);

  return (
    <p className={styles.line}>
      {year && <span>{year}</span>}
      {runtime && <span>{runtime}</span>}
      {rating && (
        <span className={styles.rating}>
          <Icon name="star" size={15} />
          <span className="visually-hidden">Rated</span>
          {rating}
        </span>
      )}
      {movie.genres?.length > 0 && <span>{movie.genres.join(", ")}</span>}
    </p>
  );
}
