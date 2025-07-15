"use client";

import { useTransition } from "react";
import { useQueryState } from "nuqs";
import GenreToggleGroup from "@/components/GenreToggleGroup";
import { movieSearchParams } from "@/lib/searchParams";
import Genre from "@/types/Genre";
import { Label } from "@/components/ui/label";

const MovieGenreFilter = ({ genres }: { genres: Genre[] }) => {
  const [isPending, startTransition] = useTransition();

  const [withGenres, setWithGenres] = useQueryState(
    "with_genres",
    movieSearchParams.with_genres.withOptions({ shallow: false, startTransition })
  );

  const handleChange = (selected: string[]) => {
    setWithGenres(selected.length !== 0 ? selected : null);
  };

  return (
    <div className="flex flex-col gap-3">
      <Label>Genres</Label>
      <GenreToggleGroup
        genres={genres}
        defaultSelectedIds={withGenres ?? []}
        onChange={handleChange}
        isDisabled={isPending}
      />
    </div>
  );
};

export default MovieGenreFilter;
