import { Suspense } from "react";
import MovieGridWrapper from "@/components/movie/MovieGridWrapper";
import MediaGridSkeleton from "@/components/MediaGridSkeleton";
import { movieFilterParamsCache } from "@/lib/movieFilterParams";
import MovieFilters from "@/components/movie/filter/MovieFilters";
import MovieSortFilter from "@/components/movie/filter/MovieSortFilter";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Discover Movies - Movie Explorer",
};

interface MoviesPageProps {
  searchParams: Promise<Record<string, string>>;
}

export default async function MoviesPage({ searchParams }: MoviesPageProps) {
  const params = await movieFilterParamsCache.parse(searchParams);

  return (
    <div className="flex flex-col sm:flex-row">
      <div className="w-full sm:w-60 shrink-0 space-y-4 pr-4 border-r border-muted">
        <MovieSortFilter />
        <MovieFilters />
      </div>
      <div className="flex-1 p-4">
        <Suspense fallback={<MediaGridSkeleton />}>
          <MovieGridWrapper searchParams={params} />
        </Suspense>
      </div>
    </div>
  );
}
