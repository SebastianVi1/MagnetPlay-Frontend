import { useState } from "react";
import Feature, { FeatureSkeleton } from "../../components/Feature/Feature";
import MovieGrid, {
  MovieGridSkeleton,
} from "../../components/MovieGrid/MovieGrid";
import Notice from "../../components/Notice/Notice";
import Shelf from "../../components/Shelf/Shelf";
import { useMovies } from "../../hooks/useMovies";
import { backdropSrc } from "../../utils/movie";
import styles from "./Home.module.css";

const FEATURED = 5;
const PAGE = 36;

export default function Home() {
  const trending = useMovies("trending");
  const recent = useMovies("recent");
  const all = useMovies("all");
  const [visible, setVisible] = useState(PAGE);

  const featured = trending.movies.filter(backdropSrc).slice(0, FEATURED);
  const moreTrending = trending.movies.filter((m) => !featured.includes(m));
  const loadingFeature = trending.status === "loading";
  const hasFeature = loadingFeature || featured.length > 0;

  const lists = [trending, recent, all];
  const nothingLoaded = lists.every((list) => list.status === "error");

  if (nothingLoaded) {
    return (
      <div className={`${styles.catalogue} ${styles.noFeature}`}>
        <Notice
          title="Movies couldn't be loaded"
          action={
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => lists.forEach((list) => list.retry())}
            >
              Try again
            </button>
          }
        >
          The server didn't respond. Check your connection, then try again.
        </Notice>
      </div>
    );
  }

  return (
    <>
      {loadingFeature && <FeatureSkeleton />}
      {featured.length > 0 && <Feature movies={featured} />}

      <div className={`${styles.shelves} ${hasFeature ? "" : styles.noFeature}`}>
        {(recent.status === "loading" || recent.movies.length > 0) && (
          <Shelf
            title="Recently added"
            movies={recent.movies}
            loading={recent.status === "loading"}
          />
        )}
        {moreTrending.length > 0 && (
          <Shelf title="More trending" movies={moreTrending} />
        )}

        <section className={styles.catalogue}>
          <h2>All movies</h2>
          {all.status === "loading" && <MovieGridSkeleton />}
          {all.status === "error" && (
            <Notice
              title="The full list couldn't be loaded"
              action={
                <button
                  type="button"
                  className="btn btn-quiet"
                  onClick={all.retry}
                >
                  Try again
                </button>
              }
            />
          )}
          {all.status === "ready" && (
            <>
              <MovieGrid movies={all.movies.slice(0, visible)} />
              {all.movies.length > visible && (
                <div className={styles.more}>
                  <button
                    type="button"
                    className="btn btn-quiet"
                    onClick={() => setVisible((count) => count + PAGE)}
                  >
                    Show more
                  </button>
                </div>
              )}
              {all.movies.length === 0 && (
                <Notice title="No movies yet">
                  Movies appear here once the server has found some.
                </Notice>
              )}
            </>
          )}
        </section>
      </div>
    </>
  );
}
