"use client";

import KeywordFilterWrapper from "@/components/KeywordFilterWrapper";
import { movieFilterParams } from "@/lib/movieFilterParams";
import { useQueryState } from "nuqs";
import { useTransition } from "react";

const MovieKeywordFilter = () => {
  const [isPending, startTransition] = useTransition();
  const [withKeywords, setWithKeywords] = useQueryState(
    "with_keywords",
    movieFilterParams.with_keywords.withOptions({ shallow: false, startTransition })
  );

  return (
    <KeywordFilterWrapper
      withKeywords={withKeywords ?? []}
      setWithKeywords={setWithKeywords}
      isDisabled={isPending}
    />
  );
};

export default MovieKeywordFilter;
