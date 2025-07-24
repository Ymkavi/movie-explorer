import MediaCardSkeleton from "@/components/MediaCardSkeleton";

const MediaGridSkeleton = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {Array.from({ length: 20 }).map((_, index) => (
        <MediaCardSkeleton key={index} />
      ))}
    </div>
  );
};

export default MediaGridSkeleton;
