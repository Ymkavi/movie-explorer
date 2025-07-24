import { tvShowSort } from "@/types/TvShow";
import {
  createSearchParamsCache,
  createSerializer,
  parseAsArrayOf,
  parseAsIsoDate,
  parseAsString,
  parseAsStringLiteral,
} from "nuqs/server";

export const tvShowFilterParams = {
  sort_by: parseAsStringLiteral(tvShowSort).withDefault("popularity.desc"),
  "air_date.gte": parseAsIsoDate,
  "air_date.lte": parseAsIsoDate,
  "first_air_date.gte": parseAsIsoDate,
  "first_air_date.lte": parseAsIsoDate,
  with_genres: parseAsArrayOf(parseAsString, ","),
  with_keywords: parseAsArrayOf(parseAsString, ","),
} as const;

export const tvShowFilterParamsCache = createSearchParamsCache(tvShowFilterParams);

export type ParsedTVShowFilterParams = Awaited<
  ReturnType<typeof tvShowFilterParamsCache.parse>
>;

export const tvShowSerializer = createSerializer(tvShowFilterParams);
