import {
  createSearchParamsCache,
  createSerializer,
  parseAsArrayOf,
  parseAsBoolean,
  parseAsIsoDate,
  parseAsString,
  parseAsStringLiteral,
} from "nuqs/server";
import { MovieSort } from "@/types/Movie";

export const movieFilterParams = {
  sort_by: parseAsStringLiteral(MovieSort).withDefault("popularity.desc"),
  include_adult: parseAsBoolean.withDefault(false),
  "release_date.gte": parseAsIsoDate,
  "release_date.lte": parseAsIsoDate,
  with_genres: parseAsArrayOf(parseAsString, ","),
  with_keywords: parseAsArrayOf(parseAsString, ","),
} as const;

export const movieFilterParamsCache = createSearchParamsCache(movieFilterParams);

export type ParsedMovieFilterParams = Awaited<
  ReturnType<typeof movieFilterParamsCache.parse>
>;

export const movieSerializer = createSerializer(movieFilterParams);
