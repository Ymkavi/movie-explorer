import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Movie from "@/types/Movie";
import { getPosterImageUrl } from "@/lib/image";
import FallbackImage from "@/components/FallbackImage";

const MovieCard = ({ movie }: { movie: Movie }) => {
  const formattedDate = movie.release_date
    ? new Date(movie.release_date).toLocaleDateString("en-us", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  return (
    <Link href={`/movie/${movie.id}`} aria-label={`View details for ${movie.title}`}>
      <Card className="hover:shadow-xl hover:scale-[1.015] transition-all duration-300 py-0 gap-3">
        <CardHeader className="px-0 relative aspect-[2/3] rounded-t-xl overflow-hidden">
          {movie.adult && (
            <span className="absolute top-2 left-2 z-10 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full shadow-md">
              18+
            </span>
          )}
          <FallbackImage
            src={getPosterImageUrl(movie.poster_path, "w500")}
            alt={movie.title}
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 200px, 100vw"
            className="object-cover"
          />
        </CardHeader>
        <CardContent className="p-2 space-y-1">
          <h3 className="text-sm font-medium truncate" title={movie.title}>
            {movie.title}
          </h3>
          <p className="text-xs text-muted-foreground flex justify-between gap-1">
            <span>⭐ {movie.vote_average.toFixed(1)}</span>
            <span className="truncate text-right" title={formattedDate}>
              {formattedDate}
            </span>
          </p>
        </CardContent>
      </Card>
    </Link>
  );
};

export default MovieCard;
