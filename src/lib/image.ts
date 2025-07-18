const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

type BackdropSize = "w300" | "w780" | "w1280" | "original";
type LogoSize = "w45" | "w92" | "w154" | "w185" | "w300" | "w500" | "original";
type PosterSize = "w92" | "w154" | "w185" | "w342" | "w500" | "w780" | "original";
type ProfileSize = "w45" | "w185" | "h632" | "original";

const getTMDBImageUrl = <TSize extends string>(path: string, size: TSize) => {
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
};

export const getBackdropImageUrl = (path: string, size: BackdropSize) =>
  getTMDBImageUrl(path, size);

export const getLogoImageUrl = (path: string, size: LogoSize) =>
  getTMDBImageUrl(path, size);

export const getPosterImageUrl = (path: string, size: PosterSize) =>
  getTMDBImageUrl(path, size);

export const getProfileImageUrl = (path: string, size: ProfileSize) =>
  getTMDBImageUrl(path, size);
