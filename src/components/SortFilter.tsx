"use client";

import { useEffect, useState } from "react";
import FilterCollapsibleTrigger from "@/components/FilterCollapsibleTrigger";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import {
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Select,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

interface SortFilterProps {
  value: string;
  onValueChange: (value: string) => void;
  isDisabled: boolean;
  sortOptions: { value: string; label: string }[];
}

const SortFilter = ({
  value,
  onValueChange,
  isDisabled,
  sortOptions,
}: SortFilterProps) => {
  const [isOpened, setIsOpened] = useState(true);

  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return (
    <Collapsible
      open={isOpened}
      onOpenChange={setIsOpened}
      disabled={isDisabled}
      className="flex flex-col items-center justify-between gap-4 p-3 border border-muted rounded-xl"
    >
      <FilterCollapsibleTrigger label="Sort By" />
      <CollapsibleContent className="w-full">
        {hydrated ? (
          <Select value={value} onValueChange={onValueChange}>
            <SelectTrigger className="text-foreground w-[200px]">
              <SelectValue placeholder="Select a sorting order" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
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

export default SortFilter;
