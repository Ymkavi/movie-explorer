import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getBackdropImageUrl, getPosterImageUrl } from "@/lib/image";
import MovieImageCarousel from "@/components/movie/MovieImageCarousel";
import { MovieImageInfo, MovieVideoInfo } from "@/types/Movie";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

interface MovieMediaSectionProps {
  posters: MovieImageInfo[];
  backdrops: MovieImageInfo[];
  videos: MovieVideoInfo[];
}

const MovieMediaSection = ({ posters, backdrops, videos }: MovieMediaSectionProps) => {
  const getVideoUrlByType = (type: "Vimeo" | "YouTube", key: string) => {
    if (type === "YouTube") {
      return `https://www.youtube.com/embed/${key}`;
    }

    return `https://player.vimeo.com/video/${key}`;
  };

  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold mb-4">Media</h2>
      <Tabs defaultValue="posters" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="posters" className="cursor-pointer">
            Posters ({posters.length})
          </TabsTrigger>
          <TabsTrigger value="backdrops" className="cursor-pointer">
            Backdrops ({backdrops.length})
          </TabsTrigger>
          <TabsTrigger value="videos" className="cursor-pointer">
            Videos ({videos.length})
          </TabsTrigger>
        </TabsList>
        <TabsContent value="posters">
          <MovieImageCarousel
            images={posters}
            getImageUrl={(path) => getPosterImageUrl(path, "w500")}
            type="Poster"
          />
        </TabsContent>
        <TabsContent value="backdrops">
          <MovieImageCarousel
            images={backdrops}
            getImageUrl={(path) => getBackdropImageUrl(path, "w780")}
            type="Backdrop"
          />
        </TabsContent>
        <TabsContent value="videos">
          <Carousel>
            <CarouselContent>
              {videos.map((video) => (
                <CarouselItem key={video.key} className="md:basis-full lg:basis-2/3">
                  <div className="rounded overflow-hidden shadow aspect-video">
                    <iframe
                      title={video.name}
                      src={getVideoUrlByType(video.site, video.key)}
                      width="100%"
                      height="100%"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </TabsContent>
      </Tabs>
    </section>
  );
};

export default MovieMediaSection;
