import MovieCard, { MovieCardSkeleton } from "../movieCard/MovieCard";
import type { TitleModel } from "../../models/titleModel";
import styles from "./MovieGrid.module.css";

export default function MovieGrid({ movies }: { movies: TitleModel[] }) {
  return (
    <ul className={styles.grid}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <MovieCard movie={movie} />
        </li>
      ))}
    </ul>
  );
}

export function MovieGridSkeleton({ count = 14 }: { count?: number }) {
  return (
    <div className={styles.grid}>
      {Array.from({ length: count }, (_, index) => (
        <MovieCardSkeleton key={index} />
      ))}
    </div>
  );
}
