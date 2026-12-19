import Catalogue from "../../components/Catalogue/Catalogue";
import { useMovies } from "../../hooks/useTitles";

export default function Home() {
  return (
    <Catalogue
      trending={useMovies("trending")}
      recent={useMovies("recent")}
      all={useMovies("all")}
      noun="movies"
      recentTitle="Recently added"
    />
  );
}
