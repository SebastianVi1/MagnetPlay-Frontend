import Icon from "../Icon/Icon";
import type { TitleModel } from "../../models/titleModel";
import {
  formatRating,
  formatRuntime,
  formatSeasons,
  releaseYear,
} from "../../utils/movie";
import styles from "./BillingLine.module.css";

/** Year, length, rating and genres, leaving out whatever is unknown. */
export default function BillingLine({ movie }: { movie: TitleModel }) {
  const year = releaseYear(movie);
  const length =
    formatRuntime(movie.runtime) ?? formatSeasons(movie.numberOfSeasons);
  const rating = formatRating(movie.tmdbRating);

  return (
    <p className={styles.line}>
      {year && <span>{year}</span>}
      {length && <span>{length}</span>}
      {rating && (
        <span className={styles.rating}>
          <Icon name="star" size={15} />
          <span className="visually-hidden">Rated</span>
          {rating}
        </span>
      )}
      {!!movie.genres?.length && <span>{movie.genres.join(", ")}</span>}
    </p>
  );
}
