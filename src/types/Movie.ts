import Credits from "@/types/Credits";
import Genre from "@/types/Genre";
import Keyword from "@/types/Keyword";
import { PaginatedGenericList } from "@/types/utils";

interface Movie {
  id: string;
  title: string;
  vote_average: number;
  release_date: string;
  poster_path: string;
  adult: boolean;
}

export type MovieList = PaginatedGenericList<Movie>;

type MovieStatus =
  | "Rumored"
  | "Planned"
  | "In Production"
  | "Post Production"
  | "Released"
  | "Canceled";

export interface ProductionCompany {
  id: string;
  logo_path: string;
  name: string;
  origin_country: string;
}

interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

interface SpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface MovieImageInfo {
  file_path: string;
}

export interface MovieVideoInfo {
  key: string;
  site: "YouTube" | "Vimeo";
  name: string;
}

export interface MovieDetails extends Movie {
  tagline: string;
  overview: string;
  genres: Genre[];
  vote_count: number;
  status: MovieStatus;
  runtime: number;
  backdrop_path: string;
  original_title: string;
  original_language: string;
  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];
  spoken_languages: SpokenLanguage[];
  homepage: string;
  credits?: Credits;
  recommendations?: MovieList;
  keywords?: { keywords: Keyword[] };
  images?: {
    posters: MovieImageInfo[];
    backdrops: MovieImageInfo[];
  };
  videos?: PaginatedGenericList<MovieVideoInfo>;
}

export const MovieSort = [
  "popularity.desc",
  "popularity.asc",
  "release_date.desc",
  "release_date.asc",
  "revenue.desc",
  "revenue.asc",
  "primary_release_date.desc",
  "primary_release_date.asc",
  "original_title.asc",
  "original_title.desc",
  "vote_average.desc",
  "vote_average.asc",
  "vote_count.desc",
  "vote_count.asc",
] as const;

export type MovieSortOption = (typeof MovieSort)[number];

export const MovieSortLabels: Record<MovieSortOption, string> = {
  "popularity.desc": "Popularity (High to Low)",
  "popularity.asc": "Popularity (Low to High)",
  "release_date.desc": "Release Date (Newest First)",
  "release_date.asc": "Release Date (Oldest First)",
  "revenue.desc": "Revenue (High to Low)",
  "revenue.asc": "Revenue (Low to High)",
  "primary_release_date.desc": "Primary Release (Newest First)",
  "primary_release_date.asc": "Primary Release (Oldest First)",
  "original_title.asc": "Title (A-Z)",
  "original_title.desc": "Title (Z-A)",
  "vote_average.desc": "Rating (High to Low)",
  "vote_average.asc": "Rating (Low to High)",
  "vote_count.desc": "Votes (Most First)",
  "vote_count.asc": "Votes (Fewest First)",
};

export default Movie;
