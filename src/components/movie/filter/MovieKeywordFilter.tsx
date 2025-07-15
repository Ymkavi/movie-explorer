"use client";

import { useState, useTransition } from "react";
import { useQueryState } from "nuqs";
import { movieSearchParams } from "@/lib/searchParams";
import { getKeywords } from "@/lib/tmdb";
import Keyword from "@/types/Keyword";
import MultipleSelector, { Option } from "@/components/ui/multiple-selector";

const MovieKeywordFilter = ({ defaultKeywords }: { defaultKeywords: Keyword[] }) => {
  const [isPending, startTransition] = useTransition();
  const [, setWithKeywords] = useQueryState(
    "with_keywords",
    movieSearchParams.with_keywords.withOptions({ shallow: false, startTransition })
  );
  const [inputValue, setInputValue] = useState("");

  const [options, setOptions] = useState<Option[]>(
    defaultKeywords.map((keyword) => ({
      value: keyword.id,
      label: keyword.name,
    }))
  );

  const handleSearch = async (query: string) => {
    const keywords = await getKeywords(query);

    return keywords.results.map((keyword) => ({
      value: keyword.id,
      label: keyword.name,
    }));
  };

  const handleKeywordChange = (options: Option[]) => {
    const keywordIds = options.map((o) => o.value);

    setOptions(options);
    setWithKeywords(keywordIds.length !== 0 ? keywordIds : null);
  };

  return (
    <MultipleSelector
      onSearch={handleSearch}
      delay={300}
      onChange={handleKeywordChange}
      value={options}
      placeholder="Filter by keywords"
      loadingIndicator={<p className="text-center text-muted-foreground">Loading...</p>}
      emptyIndicator={
        <p className="text-center text-muted-foreground">
          {inputValue.length > 0 ? "No results found." : "Start typing to search."}
        </p>
      }
      inputProps={{ onValueChange: setInputValue }}
      disabled={isPending}
    />
  );
};

export default MovieKeywordFilter;
