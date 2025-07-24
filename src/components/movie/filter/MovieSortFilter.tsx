"use client";

import { useTransition } from "react";
import { useQueryState } from "nuqs";
import { MovieSortOption, MovieSortLabels } from "@/types/Movie";
import { movieFilterParams } from "@/lib/movieFilterParams";
import SortFilter from "@/components/SortFilter";

const MovieSortFilter = () => {
  const [isPending, startTransition] = useTransition();
  const [sortBy, setSortBy] = useQueryState(
    "sort_by",
    movieFilterParams.sort_by.withOptions({ shallow: false, startTransition })
  );

  const sortOptions = Object.entries(MovieSortLabels).map(([value, label]) => ({
    value,
    label,
  }));

  return (
    <SortFilter
      isDisabled={isPending}
      sortOptions={sortOptions}
      value={sortBy}
      onValueChange={(value) => setSortBy(value as MovieSortOption)}
    />
  );
};

export default MovieSortFilter;
