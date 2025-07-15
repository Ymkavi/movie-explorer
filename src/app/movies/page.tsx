import { Suspense } from "react";
import MovieGridWrapper from "@/components/movie/MovieGridWrapper";
import MovieGridSkeleton from "@/components/movie/MovieGridSkeleton";
import { movieSearchParamsCache } from "@/lib/searchParams";
import { getGenres } from "@/lib/tmdb";
import MovieFilters from "@/components/movie/filter/MovieFilters";
import MovieSortFilter from "@/components/movie/filter/MovieSortFilter";

interface MoviesPageProps {
  searchParams: Promise<Record<string, string>>;
}

export default async function MoviesPage({ searchParams }: MoviesPageProps) {
  const params = await movieSearchParamsCache.parse(searchParams);
  const { genres } = await getGenres("movie");

  return (
    <div className="flex flex-col sm:flex-row">
      <div className="w-full sm:w-60 shrink-0 space-y-4 pr-4 border-r border-muted">
        <MovieSortFilter />
        <MovieFilters genres={genres} />
      </div>
      <div className="flex-1 p-4">
        <Suspense fallback={<MovieGridSkeleton />}>
          <MovieGridWrapper searchParams={params} />
        </Suspense>
      </div>
    </div>
  );
}
