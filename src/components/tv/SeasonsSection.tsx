import FallbackImage from "@/components/FallbackImage";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { getPosterImageUrl } from "@/lib/image";
import { TvShowSeason } from "@/types/TvShow";

const SeasonsSection = ({ seasons }: { seasons: TvShowSeason[] }) => {
  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Seasons</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {seasons.map((season) => (
          <Card key={season.id} className="py-0 gap-3">
            <CardHeader className="px-0 relative aspect-[2/3] rounded-t-xl overflow-hidden">
              {season.poster_path && (
                <FallbackImage
                  src={getPosterImageUrl(season.poster_path, "w500")}
                  alt={season.name}
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 200px, 100vw"
                  className="object-cover"
                />
              )}
              <CardTitle className="text-lg">{season.name}</CardTitle>
            </CardHeader>
            <CardContent className="px-3 pb-3 text-sm text-muted-foreground">
              <p>
                <strong>Aired: </strong>
                {season.air_date ? `${season.air_date}` : "Unknown"}
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Episodes: </strong>
                {season.episode_count}
              </p>
              {season.overview && (
                <p className="text-sm mt-2 text-muted-foreground line-clamp-4">
                  {season.overview}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default SeasonsSection;
