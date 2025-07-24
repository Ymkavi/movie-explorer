import MovieGrid from "@/components/movie/MovieGrid";
import { ParsedMovieFilterParams } from "@/lib/movieFilterParams";
import { getMovies } from "@/lib/tmdb";

const MovieGridWrapper = async ({
  searchParams,
}: {
  searchParams: ParsedMovieFilterParams;
}) => {
  const movies = await getMovies(1, searchParams);

  return <MovieGrid initialMovies={movies} />;
};

export default MovieGridWrapper;
