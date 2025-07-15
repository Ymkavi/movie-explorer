"use client";

import { useState } from "react";
import Genre from "@/types/Genre";
import { Toggle } from "@/components/ui/toggle";
import { cn } from "@/lib/utils";

interface GenreToggleGroupProps {
  genres: Genre[];
  defaultSelectedIds: string[];
  onChange: (selected: string[]) => void;
  isDisabled: boolean;
}

const GenreToggleGroup = ({
  genres,
  defaultSelectedIds,
  onChange,
  isDisabled,
}: GenreToggleGroupProps) => {
  const [selected, setSelected] = useState<string[]>(defaultSelectedIds);

  const isSelected = (id: string) => selected.includes(id);

  const toggleGenre = (id: string) => {
    const newSelected = isSelected(id)
      ? selected.filter((genreId) => genreId !== id)
      : [...selected, id];

    setSelected(newSelected);
    onChange(newSelected);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {genres.map(({ id, name }) => (
        <Toggle
          key={id}
          pressed={isSelected(id)}
          onPressedChange={() => toggleGenre(id)}
          disabled={isDisabled}
          className={cn(
            "text-xs m:text-m px-2 py-0 rounded-full border",
            isSelected(id)
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          )}
        >
          {name}
        </Toggle>
      ))}
    </div>
  );
};

export default GenreToggleGroup;
