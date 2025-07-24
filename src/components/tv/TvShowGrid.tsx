"use client";

import { useQueryStates } from "nuqs";
import InfiniteGrid from "@/components/InfiniteGrid";
import { TvShowList } from "@/types/TvShow";
import { tvShowFilterParams } from "@/lib/tvShowFilterParams";
import { getTvShows } from "@/lib/tmdb";
import TvShowCard from "@/components/tv/TvShowCard";

const TvShowGrid = ({ initialTvShows }: { initialTvShows: TvShowList }) => {
  const [searchParams] = useQueryStates(tvShowFilterParams);

  return (
    <InfiniteGrid
      initialData={initialTvShows}
      getItems={(page) => getTvShows(page, searchParams)}
      CardComponent={TvShowCard}
    />
  );
};

export default TvShowGrid;
