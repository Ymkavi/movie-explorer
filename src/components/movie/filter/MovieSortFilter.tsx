"use client";

import { useEffect, useState, useTransition } from "react";
import { useQueryState } from "nuqs";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MovieSortOption, MovieSort, MovieSortLabels } from "@/types/Movie";
import { movieSearchParams } from "@/lib/searchParams";
import FilterCollapsibleTrigger from "@/components/FilterCollapsibleTrigger";
import { Skeleton } from "@/components/ui/skeleton";

const MovieSortFilter = () => {
  const [isPending, startTransition] = useTransition();
  const [sortBy, setSortBy] = useQueryState(
    "sort_by",
    movieSearchParams.sort_by.withOptions({ shallow: false, startTransition })
  );
  const [isOpened, setIsOpened] = useState(true);

  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return (
    <Collapsible
      open={isOpened}
      onOpenChange={setIsOpened}
      disabled={isPending}
      className="flex flex-col items-center justify-between gap-4 p-3 border border-muted rounded-xl"
    >
      <FilterCollapsibleTrigger label="Sort By" />
      <CollapsibleContent className="w-full">
        {hydrated ? (
          <Select
            value={sortBy}
            onValueChange={(value) => setSortBy(value as MovieSortOption)}
          >
            <SelectTrigger className="text-foreground max-w-[200px]">
              <SelectValue placeholder="Select a sorting order" />
            </SelectTrigger>
            <SelectContent>
              {MovieSort.map((sort) => (
                <SelectItem key={sort} value={sort}>
                  {MovieSortLabels[sort]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <Skeleton className="h-9 w-48 rounded" />
        )}
      </CollapsibleContent>
    </Collapsible>
  );
};

export default MovieSortFilter;
