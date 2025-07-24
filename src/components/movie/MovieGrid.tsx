"use client";

import { useQueryStates } from "nuqs";
import { movieFilterParams } from "@/lib/movieFilterParams";
import MovieCard from "@/components/movie/MovieCard";
import { MovieList } from "@/types/Movie";
import { getMovies } from "@/lib/tmdb";
import InfiniteGrid from "@/components/InfiniteGrid";

const MovieGrid = ({ initialMovies }: { initialMovies: MovieList }) => {
  const [searchParams] = useQueryStates(movieFilterParams);

  return (
    <InfiniteGrid
      initialData={initialMovies}
      getItems={(page) => getMovies(page, searchParams)}
      CardComponent={MovieCard}
    />
  );
};

export default MovieGrid;
