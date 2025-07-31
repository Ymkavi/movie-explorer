import MovieSortFilter from "@/components/movie/filter/MovieSortFilter";
import MediaGridSkeleton from "@/components/MediaGridSkeleton";
import TvShowGridWrapper from "@/components/tv/TvShowGridWrapper";
import { tvShowFilterParamsCache } from "@/lib/tvShowFilterParams";
import { Suspense } from "react";
import TvShowFilters from "@/components/tv/filter/TvShowFilters";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Discover TV Shows - Movie Explorer",
};

interface TVShowsPageProps {
  searchParams: Promise<Record<string, string>>;
}

const TVShowsPage = async ({ searchParams }: TVShowsPageProps) => {
  const params = await tvShowFilterParamsCache.parse(searchParams);

  return (
    <div className="flex flex-col sm:flex-row">
      <div className="w-full sm:w-60 shrink-0 space-y-4 pr-4 border-r border-muted">
        <MovieSortFilter />
        <TvShowFilters />
      </div>
      <div className="flex-1 p-4">
        <Suspense fallback={<MediaGridSkeleton />}>
          <TvShowGridWrapper searchParams={params} />
        </Suspense>
      </div>
    </div>
  );
};

export default TVShowsPage;
