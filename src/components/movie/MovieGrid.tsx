"use client";

import { useEffect, useRef, useState } from "react";
import { useQueryStates } from "nuqs";
import { movieSearchParams } from "@/lib/searchParams";
import MovieCard from "@/components/movie/MovieCard";
import Movie, { MovieList } from "@/types/Movie";
import { useInView } from "react-intersection-observer";
import { getMovies } from "@/lib/tmdb";
import Spinner from "@/components/Spinner";

const MovieGrid = ({ initialMovies }: { initialMovies: MovieList }) => {
  const pageRef = useRef(initialMovies.page);
  const loadingRef = useRef(false);
  const [movies, setMovies] = useState<Movie[]>(initialMovies.results);
  const { ref, inView } = useInView();
  const [searchParams] = useQueryStates(movieSearchParams);

  useEffect(() => {
    setMovies(initialMovies.results);
    pageRef.current = initialMovies.page;
  }, [initialMovies]);

  useEffect(() => {
    const loadMoreMovies = async () => {
      if (loadingRef.current) return;
      loadingRef.current = true;

      const apiMovies = await getMovies(++pageRef.current, searchParams);

      setMovies((prevMovies) => {
        const newMovies = apiMovies.results.filter(
          (m) => !prevMovies.some((prev) => prev.id === m.id)
        );

        return [...prevMovies, ...newMovies];
      });

      loadingRef.current = false;
    };

    if (inView) {
      loadMoreMovies();
    }
  }, [inView, searchParams]);

  return (
    <>
      {movies.length === 0 ? (
        <p>No items were found that match your query.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
          {pageRef.current !== initialMovies.total_pages && (
            <div className="col-span-full flex items-center justify-center">
              <Spinner ref={ref} />
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default MovieGrid;
