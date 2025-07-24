import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const MediaCardSkeleton = () => {
  return (
    <Card className="py-0 gap-3">
      <CardHeader className="px-0 relative aspect-[2/3] rounded-t-xl overflow-hidden">
        <Skeleton className="absolute inset-0 w-full h-full rounded-md" />
      </CardHeader>
      <CardContent className="p-2 space-y-2">
        <Skeleton className="h-4 w-3/4 rounded" />
        <Skeleton className="h-3 w-1/2 rounded" />
      </CardContent>
    </Card>
  );
};

export default MediaCardSkeleton;
