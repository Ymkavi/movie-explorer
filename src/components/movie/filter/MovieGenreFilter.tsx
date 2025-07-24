"use client";

import GenreFilter from "@/components/GenreFilter";
import { movieFilterParams } from "@/lib/movieFilterParams";
import Genre from "@/types/Genre";
import { useQueryState } from "nuqs";
import { useTransition } from "react";

const MovieGenreFilter = ({ genres }: { genres: Genre[] }) => {
  const [isPending, startTransition] = useTransition();

  const [withGenres, setWithGenres] = useQueryState(
    "with_genres",
    movieFilterParams.with_genres.withOptions({ shallow: false, startTransition })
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

export default MovieGenreFilter;
