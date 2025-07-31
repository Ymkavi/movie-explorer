import TvShow from "@/types/TvShow";
import MediaCard from "@/components/MediaCard";

const TvShowCard = ({ item }: { item: TvShow }) => {
  const formattedDate = item.first_air_date
    ? new Date(item.first_air_date).toLocaleDateString("en-us", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  return (
    <MediaCard
      link={`/tv-show/${item.id}`}
      title={item.name}
      posterPath={item.poster_path}
      voteAverage={item.vote_average}
      formattedDate={formattedDate}
    />
  );
};

export default TvShowCard;
