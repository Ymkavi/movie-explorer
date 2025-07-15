export function getTMDBImageUrl(
  path: string,
  size: "w92" | "w154" | "w185" | "w342" | "w500" | "w780" | "original" = "w500"
) {
  return `https://image.tmdb.org/t/p/${size}${path}`;
}
