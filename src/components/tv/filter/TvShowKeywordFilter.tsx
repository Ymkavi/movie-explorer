"use client";

import KeywordFilterWrapper from "@/components/KeywordFilterWrapper";
import { tvShowFilterParams } from "@/lib/tvShowFilterParams";
import { useQueryState } from "nuqs";
import { useTransition } from "react";

const TvShowKeywordFilter = () => {
  const [isPending, startTransition] = useTransition();
  const [withKeywords, setWithKeywords] = useQueryState(
    "with_keywords",
    tvShowFilterParams.with_keywords.withOptions({ shallow: false, startTransition })
  );

  return (
    <KeywordFilterWrapper
      withKeywords={withKeywords ?? []}
      setWithKeywords={setWithKeywords}
      isDisabled={isPending}
    />
  );
};

export default TvShowKeywordFilter;
