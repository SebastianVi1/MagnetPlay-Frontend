import Catalogue from "../../components/Catalogue/Catalogue";
import { useTvShows } from "../../hooks/useTitles";

export default function TvShows() {
  return (
    <Catalogue
      trending={useTvShows("trending")}
      recent={useTvShows("recent")}
      all={useTvShows("all")}
      noun="TV shows"
      recentTitle="New episodes"
    />
  );
}
