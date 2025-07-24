import { ParsedTVShowFilterParams } from "@/lib/tvShowFilterParams";
import { getTvShows } from "@/lib/tmdb";
import TvShowGrid from "@/components/tv/TvShowGrid";

const TvShowGridWrapper = async ({
  searchParams,
}: {
  searchParams: ParsedTVShowFilterParams;
}) => {
  const tvShows = await getTvShows(1, searchParams);

  return <TvShowGrid initialTvShows={tvShows} />;
};

export default TvShowGridWrapper;
