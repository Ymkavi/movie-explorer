import MovieGrid from "@/components/movie/MovieGrid";
import { ParsedMovieSearchParams } from "@/lib/searchParams";
import { getMovies } from "@/lib/tmdb";

const MovieGridWrapper = async ({
  searchParams,
}: {
  searchParams: ParsedMovieSearchParams;
}) => {
  const movies = await getMovies(1, searchParams);

  return <MovieGrid initialMovies={movies} />;
};

export default MovieGridWrapper;
