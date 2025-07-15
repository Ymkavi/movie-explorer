import { Suspense } from "react";
import MovieGridWrapper from "@/components/movie/MovieGridWrapper";
import MovieGridSkeleton from "@/components/movie/MovieGridSkeleton";
import { movieSearchParamsCache } from "@/lib/searchParams";

interface MoviesPageProps {
  searchParams: Promise<Record<string, string>>;
}

export default async function MoviesPage({ searchParams }: MoviesPageProps) {
  const params = await movieSearchParamsCache.parse(searchParams);

  return (
    <Suspense fallback={<MovieGridSkeleton />}>
      <MovieGridWrapper searchParams={params} />
    </Suspense>
  );
}
