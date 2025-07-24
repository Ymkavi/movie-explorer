"use client";

import { useTransition } from "react";
import { useQueryState } from "nuqs";
import { movieFilterParams } from "@/lib/movieFilterParams";
import AdultFilter from "@/components/AdultFilter";

const MovieAdultFilter = () => {
  const [isPending, startTransition] = useTransition();
  const [includeAdult, setIncludeAdult] = useQueryState(
    "include_adult",
    movieFilterParams.include_adult.withOptions({ shallow: false, startTransition })
  );

  return (
    <AdultFilter
      isChecked={includeAdult}
      onCheckedChange={setIncludeAdult}
      isDisabled={isPending}
    />
  );
};

export default MovieAdultFilter;
