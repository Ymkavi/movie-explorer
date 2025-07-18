import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { MovieImageInfo } from "@/types/Movie";

interface MovieImageCarouselProps {
  images: MovieImageInfo[];
  getImageUrl: (path: string) => string;
  type: string;
}

const MovieImageCarousel = ({ images, getImageUrl, type }: MovieImageCarouselProps) => {
  return (
    <Carousel>
      <CarouselContent>
        {images.map(({ file_path }, i) => (
          <CarouselItem
            key={file_path}
            className="basis-2/3 sm:basis-1/3 md:basis-1/4 lg:basis-1/6"
          >
            <div className="relative rounded overflow-hidden shadow w-[160px] h-[240px] mx-0">
              <Image
                src={getImageUrl(file_path)}
                alt={`${type} ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 160px, (min-width: 640px) 120px, 100vw"
                className="object-cover rounded"
                loading="lazy"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
};

export default MovieImageCarousel;
