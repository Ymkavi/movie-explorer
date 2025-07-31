"use server";

import { ParsedMovieFilterParams, movieSerializer } from "@/lib/movieFilterParams";
import { ParsedTVShowFilterParams, tvShowSerializer } from "@/lib/tvShowFilterParams";
import { GenreList } from "@/types/Genre";
import Keyword, { KeywordList } from "@/types/Keyword";
import { MovieDetails, MovieList } from "@/types/Movie";
import { TvShowDetails, TvShowList } from "@/types/TvShow";

const BASE_URL = "https://api.themoviedb.org/3";
const TMDB_AUTH_TOKEN = process.env.TMDB_AUTH_TOKEN!;

const fetchTMDB = async <T>(
  path: string,
  searchParams?: Record<string, string> | URLSearchParams,
  options?: RequestInit
) => {
  const urlSearchParams =
    searchParams instanceof URLSearchParams
      ? searchParams
      : new URLSearchParams(searchParams);

  const response = await fetch(`${BASE_URL}${path}?${urlSearchParams.toString()}`, {
    ...options,
    headers: { Authorization: `Bearer ${TMDB_AUTH_TOKEN}` },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Something went wrong");
  }

  return (await response.json()) as T;
};

export const getPopularMovies = async (page: number = 1) => {
  return await fetchTMDB<MovieList>("/movie/popular", {
    page: page.toString(),
  });
};

export const getMovies = async (page: number, params: ParsedMovieFilterParams) => {
  const searchParams = new URLSearchParams(movieSerializer(params));
  searchParams.set("page", page.toString());

  return await fetchTMDB<MovieList>("/discover/movie", searchParams);
};

type AppendToMovieDetailsOption =
  | "images"
  | "recommendations"
  | "credits"
  | "keywords"
  | "videos";

export const getMovieDetails = async (
  movieId: string,
  appendToResponse?: AppendToMovieDetailsOption[]
) => {
  const searchParams = appendToResponse && {
    append_to_response: appendToResponse.join(","),
  };

  return await fetchTMDB<MovieDetails>(`/movie/${movieId}`, searchParams);
};

export const getTvShows = async (page: number, params: ParsedTVShowFilterParams) => {
  const searchParams = new URLSearchParams(tvShowSerializer(params));
  searchParams.set("page", page.toString());

  return fetchTMDB<TvShowList>("/discover/tv", searchParams);
};

type AppendToTvShowDetailsOption =
  | "images"
  | "recommendations"
  | "credits"
  | "videos"
  | "keywords";

export const getTvShowDetails = async (
  tvShowId: string,
  appendToResponse?: AppendToTvShowDetailsOption[]
) => {
  const searchParams = appendToResponse && {
    append_to_response: appendToResponse.join(","),
  };

  return await fetchTMDB<TvShowDetails>(`/tv/${tvShowId}`, searchParams);
};

export const getGenres = async (type: "movie" | "tv") => {
  return await fetchTMDB<GenreList>(`/genre/${type}/list`);
};

export const getKeywords = async (query: string, page: number = 1) => {
  return await fetchTMDB<KeywordList>("/search/keyword", {
    query,
    page: page.toString(),
  });
};

export const getKeywordById = async (id: string) => {
  return await fetchTMDB<Keyword>(`/keyword/${id}`);
};

export const getKeywordsByIds = async (ids: string[]) => {
  return await Promise.all(ids.map(getKeywordById));
};
