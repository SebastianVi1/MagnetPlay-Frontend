import { useState } from "react";
import Feature, { FeatureSkeleton } from "../Feature/Feature";
import MovieGrid, { MovieGridSkeleton } from "../MovieGrid/MovieGrid";
import Notice from "../Notice/Notice";
import Shelf from "../Shelf/Shelf";
import type { TitleList } from "../../hooks/useTitles";
import { backdropSrc } from "../../utils/movie";
import styles from "./Catalogue.module.css";

const FEATURED = 5;
const PAGE = 36;

interface CatalogueProps {
  trending: TitleList;
  recent: TitleList;
  all: TitleList;
  /** What the titles are called: "movies" or "TV shows". */
  noun: string;
  recentTitle: string;
}

/** The front page of the movies or the TV shows. */
export default function Catalogue({
  trending,
  recent,
  all,
  noun,
  recentTitle,
}: CatalogueProps) {
  const name = noun[0].toUpperCase() + noun.slice(1);
  const [visible, setVisible] = useState(PAGE);

  const featured = trending.titles.filter(backdropSrc).slice(0, FEATURED);
  const moreTrending = trending.titles.filter((m) => !featured.includes(m));
  const loadingFeature = trending.status === "loading";
  const hasFeature = loadingFeature || featured.length > 0;

  const lists = [trending, recent, all];
  const nothingLoaded = lists.every((list) => list.status === "error");

  if (nothingLoaded) {
    return (
      <div className={`${styles.catalogue} ${styles.noFeature}`}>
        <Notice
          title={`${name} couldn't be loaded`}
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
        {(recent.status === "loading" || recent.titles.length > 0) && (
          <Shelf
            title={recentTitle}
            movies={recent.titles}
            loading={recent.status === "loading"}
          />
        )}
        {moreTrending.length > 0 && (
          <Shelf title="More trending" movies={moreTrending} />
        )}

        <section className={styles.catalogue}>
          <h2>All {noun}</h2>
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
              <MovieGrid movies={all.titles.slice(0, visible)} />
              {all.titles.length > visible && (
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
              {all.titles.length === 0 && (
                <Notice title={`No ${noun} yet`}>
                  {name} appear here once the server has found some.
                </Notice>
              )}
            </>
          )}
        </section>
      </div>
    </>
  );
}
