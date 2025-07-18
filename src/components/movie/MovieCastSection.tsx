import FallbackImage from "@/components/FallbackImage";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { getProfileImageUrl } from "@/lib/image";
import { CastMember } from "@/types/Credits";

const MovieCastSection = ({ cast }: { cast: CastMember[] }) => {
  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Top Cast</h2>
      <Carousel>
        <CarouselContent>
          {cast.map((actor) => (
            <CarouselItem
              key={actor.id}
              className="basis-1/2 sm:basis-1/4 md:basis-1/5 lg:basis-1/6 xl:basis-1/8 pb-2"
            >
              <Card className="hover:shadow-xl hover:scale-[1.005] transition-all duration-300 py-0">
                <CardHeader className="w-full mx-auto relative aspect-[2/3] rounded-t-xl overflow-hidden">
                  <FallbackImage
                    src={getProfileImageUrl(actor.profile_path, "w185")}
                    alt={actor.name}
                    fill
                    sizes="(max-width: 768px) 40vw, (min-width: 1024px) 140px"
                    className="object-cover"
                  />
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center px-2 py-3 space-y-1">
                  <p className="text-xs font-medium truncate text-center w-full">
                    {actor.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate text-center w-full">
                    {actor.character}
                  </p>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
};

export default MovieCastSection;
