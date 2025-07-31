import FallbackImage from "@/components/FallbackImage";
import { Badge } from "@/components/ui/badge";
import { getPosterImageUrl } from "@/lib/image";
import { getPageTitle } from "@/lib/utils";
import { TvShowDetails } from "@/types/TvShow";
import Link from "next/link";

interface TvShowMainInfoSectionProps {
  tvShow: TvShowDetails;
}

const TvShowMainInfoSection = ({ tvShow }: TvShowMainInfoSectionProps) => {
  return (
    <div className="flex flex-col md:flex-row gap-6">
      <div className="w-full lg:w-1/3">
        <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-lg">
          <FallbackImage
            src={getPosterImageUrl(tvShow.poster_path, "w500")}
            alt={tvShow.name}
            fill
            sizes="(min-width: 1024px) 300px, 100vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
      <div className="flex-1 space-y-3">
        <h1 className="text-3xl font-bold">
          {getPageTitle(tvShow.name, tvShow.first_air_date)}
        </h1>
        {tvShow.original_name !== tvShow.name && (
          <p className="text-muted-foreground text-sm italic">
            Original title: {tvShow.original_name}
          </p>
        )}
        {tvShow.tagline && (
          <p className="italic text-muted-foreground">{tvShow.tagline}</p>
        )}
        <div className="flex flex-wrap gap-2 text-sm">
          {tvShow.genres.map((genre) => (
            <Badge key={genre.id} asChild>
              <Link href={`/tv-shows?with_genres=${genre.id}`}>{genre.name}</Link>
            </Badge>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{tvShow.overview}</p>
        <ul className="text-sm grid grid-cols-2 gap-x-4 gap-y-2 pt-2">
          <li>
            <strong>Status:</strong> {tvShow.status}
          </li>
          <li>
            <strong>Type:</strong> {tvShow.type}
          </li>
          <li>
            <strong>First Air Date:</strong>{" "}
            {new Date(tvShow.first_air_date).toLocaleDateString("en-us")}
          </li>
          <li>
            <strong>Vote Average:</strong> ⭐ {tvShow.vote_average.toFixed(1)}
          </li>
          <li>
            <strong>Seasons:</strong> {tvShow.number_of_seasons}
          </li>
          <li>
            <strong>Episodes:</strong> {tvShow.number_of_episodes}
          </li>
          <li>
            <strong>Original Language:</strong> {tvShow.original_language.toUpperCase()}
          </li>
          {tvShow.credits?.crew && (
            <>
              {tvShow.credits.crew.find((c) => c.job.includes("Director")) && (
                <li>
                  <strong>Director:</strong>{" "}
                  {tvShow.credits.crew.find((c) => c.job.includes("Director"))?.name}
                </li>
              )}
              {tvShow.credits.crew.find((c) => c.job.includes("Producer")) && (
                <li>
                  <strong>Producer:</strong>{" "}
                  {tvShow.credits.crew
                    .filter((c) => c.job.includes("Producer"))
                    .map((p) => p.name)
                    .join(", ")}
                </li>
              )}
            </>
          )}
          {tvShow.production_countries.length > 0 && (
            <li className="col-span-2">
              <strong>Production Countries:</strong>{" "}
              {tvShow.production_countries.map((c) => c.name).join(", ")}
            </li>
          )}
          {tvShow.spoken_languages.length > 0 && (
            <li className="col-span-2">
              <strong>Spoken Languages:</strong>{" "}
              {tvShow.spoken_languages.map((l) => l.name).join(", ")}
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default TvShowMainInfoSection;
