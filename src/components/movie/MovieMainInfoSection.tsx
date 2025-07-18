import FallbackImage from "@/components/FallbackImage";
import { Badge } from "@/components/ui/badge";
import { getPosterImageUrl } from "@/lib/image";
import { MovieDetails } from "@/types/Movie";
import Link from "next/link";

interface MovieMainInfoSectionProps {
  header: string;
  movie: Pick<
    MovieDetails,
    | "title"
    | "original_title"
    | "poster_path"
    | "tagline"
    | "overview"
    | "genres"
    | "status"
    | "release_date"
    | "runtime"
    | "vote_average"
    | "original_language"
    | "adult"
    | "production_countries"
    | "spoken_languages"
    | "credits"
  >;
}

const MovieMainInfoSection = ({ movie, header }: MovieMainInfoSectionProps) => {
  return (
    <section className="flex flex-col lg:flex-row gap-6">
      <div className="w-full lg:w-1/3">
        <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-lg">
          <FallbackImage
            src={getPosterImageUrl(movie.poster_path, "w500")}
            alt={movie.title}
            fill
            sizes="(min-width: 1024px) 300px, 100vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
      <div className="flex-1 space-y-3">
        <h1 className="text-3xl font-bold">{header}</h1>
        {movie.original_title !== movie.title && (
          <p className="text-muted-foreground text-sm italic">
            Original title: {movie.original_title}
          </p>
        )}
        {movie.tagline && <p className="italic text-muted-foreground">{movie.tagline}</p>}
        <div className="flex flex-wrap gap-2 text-sm">
          {movie.genres.map((genre) => (
            <Badge key={genre.id} asChild>
              <Link href={`/movies?with_genres=${genre.id}`}>{genre.name}</Link>
            </Badge>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{movie.overview}</p>
        <ul className="text-sm grid grid-cols-2 gap-x-4 gap-y-2 pt-2">
          <li>
            <strong>Status:</strong> {movie.status}
          </li>
          <li>
            <strong>Release Date:</strong>{" "}
            {new Date(movie.release_date).toLocaleDateString("en-us")}
          </li>
          <li>
            <strong>Runtime:</strong> {movie.runtime} min
          </li>
          <li>
            <strong>Vote Average:</strong> ⭐ {movie.vote_average.toFixed(1)}
          </li>
          <li>
            <strong>Original Language:</strong> {movie.original_language.toUpperCase()}
          </li>
          <li>
            <strong>Adult:</strong> {movie.adult ? "Yes 🔞" : "No"}
          </li>
          {movie.credits?.crew && (
            <>
              {movie.credits.crew.find((c) => c.job === "Director") && (
                <li>
                  <strong>Director:</strong>{" "}
                  {movie.credits.crew.find((c) => c.job === "Director")?.name}
                </li>
              )}
              {movie.credits.crew.find((c) => c.job === "Producer") && (
                <li>
                  <strong>Producer:</strong>{" "}
                  {movie.credits.crew
                    .filter((c) => c.job === "Producer")
                    .map((p) => p.name)
                    .join(", ")}
                </li>
              )}
            </>
          )}
          {movie.production_countries.length > 0 && (
            <li className="col-span-2">
              <strong>Production Countries:</strong>{" "}
              {movie.production_countries.map((c) => c.name).join(", ")}
            </li>
          )}
          {movie.spoken_languages.length > 0 && (
            <li className="col-span-2">
              <strong>Spoken Languages:</strong>{" "}
              {movie.spoken_languages.map((l) => l.name).join(", ")}
            </li>
          )}
        </ul>
      </div>
    </section>
  );
};

export default MovieMainInfoSection;
