import { getGenres } from "@/lib/tmdb";
import MovieGenreFilter from "@/components/movie/filter/MovieGenreFilter";

const MovieGenreFilterWrapper = async () => {
  const { genres } = await getGenres("movie");

  return <MovieGenreFilter genres={genres} />;
};

export default MovieGenreFilterWrapper;
