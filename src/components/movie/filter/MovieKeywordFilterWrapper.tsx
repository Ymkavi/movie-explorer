"use client";

import { useEffect, useState } from "react";
import { movieSearchParams } from "@/lib/searchParams";
import { getKeywordsByIds } from "@/lib/tmdb";
import { useQueryState } from "nuqs";
import Keyword from "@/types/Keyword";
import MovieKeywordFilter from "@/components/movie/filter/MovieKeywordFilter";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";

const MovieKeywordFilterWrapper = () => {
  const [with_keywords] = useQueryState("with_keywords", movieSearchParams.with_keywords);
  const [defaultKeywords, setDefaultKeywords] = useState<Keyword[]>([]);
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    if (hasFetched) {
      return;
    }

    if (!with_keywords || with_keywords.length === 0) {
      setHasFetched(true);
      return;
    }

    const fetchKeywords = async (ids: string[]) => {
      const keywords = await getKeywordsByIds(ids);

      setDefaultKeywords(keywords);
      setHasFetched(true);
    };

    fetchKeywords(with_keywords);
  }, [hasFetched, with_keywords]);

  return (
    <div className="flex flex-col gap-3">
      <Label>Keywords</Label>
      {hasFetched ? (
        <MovieKeywordFilter defaultKeywords={defaultKeywords} />
      ) : (
        <Skeleton className="h-9 w-48 rounded" />
      )}
    </div>
  );
};

export default MovieKeywordFilterWrapper;
