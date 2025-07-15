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

export const movieSearchParams = {
  sort_by: parseAsStringLiteral(MovieSort).withDefault("popularity.desc"),
  include_adult: parseAsBoolean.withDefault(false),
  "release_date.gte": parseAsIsoDate,
  "release_date.lte": parseAsIsoDate,
  with_genres: parseAsArrayOf(parseAsString, ","),
  with_keywords: parseAsArrayOf(parseAsString, ","),
} as const;

export const movieSearchParamsCache = createSearchParamsCache(movieSearchParams);

export type ParsedMovieSearchParams = Awaited<
  ReturnType<typeof movieSearchParamsCache.parse>
>;

export const movieSerializer = createSerializer(movieSearchParams);

export type MovieSearchParam = keyof typeof movieSearchParams;
