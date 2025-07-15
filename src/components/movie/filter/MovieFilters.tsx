import FilterCollapsibleTrigger from "@/components/FilterCollapsibleTrigger";
import MovieAdultFilter from "@/components/movie/filter/MovieAdultFilter";
import MovieGenreFilterWrapper from "@/components/movie/filter/MovieGenreFilterWrapper";
import MovieKeywordFilterWrapper from "@/components/movie/filter/MovieKeywordFilterWrapper";
import MovieReleaseRangeFilter from "@/components/movie/filter/MovieReleaseRangeFilter";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";

const MovieFilters = () => {
  return (
    <Collapsible
      defaultOpen
      className="flex flex-col items-center justify-between gap-4 p-3 border border-muted rounded-xl"
    >
      <FilterCollapsibleTrigger label="Filters" />
      <CollapsibleContent className="w-full flex flex-col gap-4">
        <MovieAdultFilter />
        <Separator />
        <MovieReleaseRangeFilter />
        <Separator />
        <MovieGenreFilterWrapper />
        <Separator />
        <MovieKeywordFilterWrapper />
      </CollapsibleContent>
    </Collapsible>
  );
};

export default MovieFilters;
