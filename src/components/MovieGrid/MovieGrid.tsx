import MovieCard, { MovieCardSkeleton } from "../movieCard/MovieCard";
import type { MovieModel } from "../../models/movieModel";
import styles from "./MovieGrid.module.css";

export default function MovieGrid({ movies }: { movies: MovieModel[] }) {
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
