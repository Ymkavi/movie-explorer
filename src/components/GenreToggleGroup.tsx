"use client";

import Genre from "@/types/Genre";
import { cn } from "@/lib/utils";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface GenreToggleGroupProps {
  genres: Genre[];
  selectedIds: string[];
  onChange: (selected: string[]) => void;
  isDisabled: boolean;
}

const GenreToggleGroup = ({
  genres,
  selectedIds,
  onChange,
  isDisabled,
}: GenreToggleGroupProps) => {
  return (
    <ToggleGroup
      type="multiple"
      value={selectedIds}
      onValueChange={(value) => onChange(value)}
      className="flex flex-wrap gap-2"
    >
      {genres.map(({ id, name }) => (
        <ToggleGroupItem
          key={id}
          value={id.toString()}
          aria-label={`Toggle ${name}`}
          disabled={isDisabled}
          className={cn(
            "text-xs m:text-m rounded-full first:rounded-full last:rounded-full border block min-w-fit cursor-pointer",
            selectedIds.includes(id)
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          )}
        >
          {name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
};

export default GenreToggleGroup;
