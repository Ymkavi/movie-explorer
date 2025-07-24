import Link from "next/link";
import FallbackImage from "@/components/FallbackImage";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { getPosterImageUrl } from "@/lib/image";

interface MediaCardProps {
  link: string;
  title: string;
  posterPath: string;
  voteAverage: number;
  formattedDate: string;
  adult?: boolean;
}

const MediaCard = ({
  link,
  title,
  adult,
  posterPath,
  voteAverage,
  formattedDate,
}: MediaCardProps) => {
  return (
    <Link href={link} aria-label={`View details for ${title}`}>
      <Card className="hover:shadow-xl hover:scale-[1.015] transition-all duration-300 py-0 gap-3">
        <CardHeader className="px-0 relative aspect-[2/3] rounded-t-xl overflow-hidden">
          {adult && (
            <span className="absolute top-2 left-2 z-10 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full shadow-md">
              18+
            </span>
          )}
          <FallbackImage
            src={getPosterImageUrl(posterPath, "w500")}
            alt={title}
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 200px, 100vw"
            className="object-cover"
          />
        </CardHeader>
        <CardContent className="p-2 space-y-1">
          <h3 className="text-sm font-medium truncate" title={title}>
            {title}
          </h3>
          <p className="text-xs text-muted-foreground flex justify-between gap-1">
            <span>⭐ {voteAverage.toFixed(1)}</span>
            <span className="truncate text-right" title={formattedDate}>
              {formattedDate}
            </span>
          </p>
        </CardContent>
      </Card>
    </Link>
  );
};

export default MediaCard;
