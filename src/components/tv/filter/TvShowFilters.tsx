import FilterCollapsibleTrigger from "@/components/FilterCollapsibleTrigger";
import TvShowAirDatesFilter from "@/components/tv/filter/TvShowAirDatesFilter";
import TvShowFirstAirDatesFilter from "@/components/tv/filter/TvShowFirstAirDatesFilter";
import TvShowGenreFilter from "@/components/tv/filter/TvShowGenreFilter";
import TvShowKeywordFilter from "@/components/tv/filter/TvShowKeywordFilter";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { getGenres } from "@/lib/tmdb";

const TvShowFilters = async () => {
  const { genres } = await getGenres("tv");

  return (
    <Collapsible
      defaultOpen
      className="flex flex-col items-center justify-between gap-4 p-3 border border-muted rounded-xl"
    >
      <FilterCollapsibleTrigger label="Filters" />
      <CollapsibleContent className="w-full flex flex-col gap-4">
        <TvShowAirDatesFilter />
        <Separator />
        <TvShowFirstAirDatesFilter />
        <Separator />
        <TvShowGenreFilter genres={genres} />
        <Separator />
        <TvShowKeywordFilter />
      </CollapsibleContent>
    </Collapsible>
  );
};

export default TvShowFilters;
