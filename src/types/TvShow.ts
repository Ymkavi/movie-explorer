import {
  MediaImages,
  MediaVideos,
  ProductionCompany,
  ProductionCountry,
  SpokenLanguage,
} from "@/types/common";
import Credits from "@/types/Credits";
import Genre from "@/types/Genre";
import Keyword from "@/types/Keyword";
import { PaginatedGenericList } from "@/types/utils";

interface TvShow {
  id: string;
  name: string;
  poster_path: string;
  first_air_date: string;
  vote_average: number;
}

export type TvShowList = PaginatedGenericList<TvShow>;

type TvShowStatus =
  | "Returning Series"
  | "Planned"
  | "In Production"
  | "Ended"
  | "Canceled"
  | "Pilot";

enum TvShowType {
  Documentary,
  News,
  Miniseries,
  Reality,
  Scripted,
  "Talk Show",
  Video,
}

export interface TvShowSeason {
  id: string;
  name: string;
  overview: string;
  poster_path?: string;
  air_date: string;
  episode_count: number;
}

export interface TvShowDetails extends TvShow {
  original_name: string;
  tagline: string;
  overview: string;
  status: TvShowStatus;
  type: TvShowType;
  original_language: string;
  spoken_languages: SpokenLanguage[];
  vote_count: number;
  seasons: TvShowSeason[];
  genres: Genre[];
  number_of_seasons: number;
  number_of_episodes: number;
  credits?: Credits;
  production_countries: ProductionCountry[];
  production_companies: ProductionCompany[];
  images?: MediaImages;
  videos?: MediaVideos;
  keywords?: { results: Keyword[] };
  recommendations?: TvShowList;
  homepage?: string;
}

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
