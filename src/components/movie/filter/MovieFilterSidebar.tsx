import MovieFilters from "@/components/movie/filter/MovieFilters";
import MovieSortFilter from "@/components/movie/filter/MovieSortFilter";

const MovieFilterSidebar = () => {
  return (
    <div className="w-full sm:w-60 shrink-0 space-y-4 pr-4 border-r border-muted">
      <MovieSortFilter />
      <MovieFilters />
    </div>
  );
};

export default MovieFilterSidebar;
