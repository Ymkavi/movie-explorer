"use client";

import { useTransition } from "react";
import { useQueryState } from "nuqs";
import { movieSearchParams } from "@/lib/searchParams";
import AdultFilter from "@/components/AdultFilter";

const MovieAdultFilter = () => {
  const [isPending, startTransition] = useTransition();
  const [includeAdult, setIncludeAdult] = useQueryState(
    "include_adult",
    movieSearchParams.include_adult.withOptions({ shallow: false, startTransition })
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
