"use client";

import { useEffect, useState } from "react";
import { getKeywordsByIds } from "@/lib/tmdb";
import Keyword from "@/types/Keyword";
import KeywordFilter from "@/components/KeywordFilter";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";

interface KeywordFilterWrapperProps {
  withKeywords: string[];
  setWithKeywords: (keywords: string[] | null) => void;
  isDisabled: boolean;
}

const KeywordFilterWrapper = ({
  withKeywords,
  setWithKeywords,
  isDisabled,
}: KeywordFilterWrapperProps) => {
  const [defaultKeywords, setDefaultKeywords] = useState<Keyword[]>([]);
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    if (hasFetched) {
      return;
    }

    if (!withKeywords || withKeywords.length === 0) {
      setHasFetched(true);
      return;
    }

    const fetchKeywords = async (ids: string[]) => {
      const keywords = await getKeywordsByIds(ids);

      setDefaultKeywords(keywords);
      setHasFetched(true);
    };

    fetchKeywords(withKeywords);
  }, [hasFetched, withKeywords]);

  return (
    <div className="flex flex-col gap-3">
      <Label>Keywords</Label>
      {hasFetched ? (
        <KeywordFilter
          defaultKeywords={defaultKeywords}
          setWithKeywords={setWithKeywords}
          isDisabled={isDisabled}
        />
      ) : (
        <Skeleton className="h-9 w-48 rounded" />
      )}
    </div>
  );
};

export default KeywordFilterWrapper;
