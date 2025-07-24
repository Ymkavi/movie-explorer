"use client";

import { useState } from "react";
import { getKeywords } from "@/lib/tmdb";
import Keyword from "@/types/Keyword";
import MultipleSelector, { Option } from "@/components/ui/multiple-selector";

interface KeywordFilterProps {
  defaultKeywords: Keyword[];
  setWithKeywords: (keywords: string[] | null) => void;
  isDisabled: boolean;
}

const KeywordFilter = ({
  defaultKeywords,
  setWithKeywords,
  isDisabled,
}: KeywordFilterProps) => {
  const [inputValue, setInputValue] = useState("");

  const mapKeywords = (keywords: Keyword[]) =>
    keywords.map((keyword) => ({ value: keyword.id, label: keyword.name }));

  const [options, setOptions] = useState<Option[]>(mapKeywords(defaultKeywords));

  const handleSearch = async (query: string) => {
    const keywords = await getKeywords(query);

    return mapKeywords(keywords.results);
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
      disabled={isDisabled}
    />
  );
};

export default KeywordFilter;
