import { PaginatedGenericList } from "@/types/utils";

export interface SpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface ProductionCompany {
  id: string;
  logo_path: string;
  name: string;
  origin_country: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface ImageInfo {
  file_path: string;
}

export interface MediaImages {
  posters: ImageInfo[];
  backdrops: ImageInfo[];
}

export interface VideoInfo {
  key: string;
  site: "YouTube" | "Vimeo";
  name: string;
}

export type MediaVideos = PaginatedGenericList<VideoInfo>;
