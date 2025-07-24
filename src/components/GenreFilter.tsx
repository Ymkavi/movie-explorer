import GenreToggleGroup from "@/components/GenreToggleGroup";
import Genre from "@/types/Genre";
import { Label } from "@/components/ui/label";

interface GenreFilterProps {
  genres: Genre[];
  selectedGenreIds: string[];
  onGenresSelected: (genres: string[] | null) => void;
  isDisabled: boolean;
}

const GenreFilter = ({
  genres,
  selectedGenreIds,
  onGenresSelected,
  isDisabled,
}: GenreFilterProps) => {
  const handleChange = (selected: string[]) => {
    onGenresSelected(selected.length !== 0 ? selected : null);
  };

  return (
    <div className="flex flex-col gap-3">
      <Label>Genres</Label>
      <GenreToggleGroup
        genres={genres}
        selectedIds={selectedGenreIds}
        onChange={handleChange}
        isDisabled={isDisabled}
      />
    </div>
  );
};

export default GenreFilter;
