import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const MoviePageSkeleton = () => {
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <section className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-1/3">
          <Skeleton className="w-full aspect-[2/3] rounded-xl" />
        </div>
        <div className="flex-1 space-y-3">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-4 w-2/3" />
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-6 w-16 rounded-full" />
            ))}
          </div>
          <Skeleton className="h-16 w-full" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Seasons</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <Card key={index} className="py-0 gap-3 shadow-none border-1">
              <CardHeader className="px-0 relative aspect-[2/3] rounded-t-xl overflow-hidden">
                <Skeleton className="absolute inset-0 w-full h-full" />
                <CardTitle>
                  <Skeleton className="w-3/4 h-6 mt-2 ml-3" />
                </CardTitle>
              </CardHeader>
              <CardContent className="px-3 pb-3 text-sm text-muted-foreground space-y-2 mt-2">
                <Skeleton className="w-2/3 h-4" />
                <Skeleton className="w-1/3 h-4" />
                <Skeleton className="w-full h-16" />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Media</h2>
        <div className="flex gap-2 mb-4">
          <Skeleton className="h-8 w-20 rounded" />
          <Skeleton className="h-8 w-20 rounded" />
          <Skeleton className="h-8 w-20 rounded" />
        </div>
        <div className="flex gap-4 overflow-x-auto">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton
              key={i}
              className="w-40 md:w-48 lg:w-60 aspect-[2/3] rounded-lg shrink-0"
            />
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Keywords</h2>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-6 w-20 rounded-full" />
          ))}
        </div>
      </section>
      {/* Production */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Production</h2>
        <Skeleton className="h-6 w-28 mb-2" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-lg" />
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Recommendations</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[2/3] w-full rounded-lg" />
          ))}
        </div>
      </section>
    </main>
  );
};

export default MoviePageSkeleton;
