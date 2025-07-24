"use client";

import { useTransition } from "react";
import { useQueryState } from "nuqs";
import { tvShowFilterParams } from "@/lib/tvShowFilterParams";
import { tvShowSortLabels, TvShowSortOption } from "@/types/TvShow";
import SortFilter from "@/components/SortFilter";

const TvShowSortFilter = () => {
  const [isPending, startTransition] = useTransition();
  const [sortBy, setSortBy] = useQueryState(
    "sort_by",
    tvShowFilterParams.sort_by.withOptions({ shallow: false, startTransition })
  );

  const sortOptions = Object.entries(tvShowSortLabels).map(([value, label]) => ({
    value,
    label,
  }));

  return (
    <SortFilter
      value={sortBy}
      onValueChange={(value) => setSortBy(value as TvShowSortOption)}
      isDisabled={isPending}
      sortOptions={sortOptions}
    />
  );
};

export default TvShowSortFilter;
