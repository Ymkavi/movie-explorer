"use client";

import GenreFilter from "@/components/GenreFilter";
import { tvShowFilterParams } from "@/lib/tvShowFilterParams";
import Genre from "@/types/Genre";
import { useQueryState } from "nuqs";
import { useTransition } from "react";

const TvShowGenreFilter = ({ genres }: { genres: Genre[] }) => {
  const [isPending, startTransition] = useTransition();

  const [withGenres, setWithGenres] = useQueryState(
    "with_genres",
    tvShowFilterParams.with_genres.withOptions({ shallow: false, startTransition })
  );

  return (
    <GenreFilter
      genres={genres}
      selectedGenreIds={withGenres ?? []}
      onGenresSelected={setWithGenres}
      isDisabled={isPending}
    />
  );
};

export default TvShowGenreFilter;
