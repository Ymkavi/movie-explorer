import { PaginatedGenericList } from "@/types/utils";

interface TvShow {
  id: string;
  name: string;
  poster_path: string;
  first_air_date?: string;
  vote_average: number;
}

export type TvShowList = PaginatedGenericList<TvShow>;

export const tvShowSort = [
  "first_air_date.asc",
  "first_air_date.desc",
  "name.asc",
  "name.desc",
  "popularity.asc",
  "popularity.desc",
  "vote_average.asc",
  "vote_average.desc",
  "vote_count.asc",
  "vote_count.desc",
] as const;

export type TvShowSortOption = (typeof tvShowSort)[number];

export const tvShowSortLabels: Record<TvShowSortOption, string> = {
  "first_air_date.asc": "First Air Date (Oldest First)",
  "first_air_date.desc": "First Air Date (Newest First)",
  "name.asc": "Name (A-Z)",
  "name.desc": "Name (Z-A)",
  "popularity.asc": "Popularity (Low to High)",
  "popularity.desc": "Popularity (High to Low)",
  "vote_average.asc": "Rating (Low to High)",
  "vote_average.desc": "Rating (High to Low)",
  "vote_count.asc": "Vote Count (Fewest First)",
  "vote_count.desc": "Vote Count (Most First)",
};

export default TvShow;
