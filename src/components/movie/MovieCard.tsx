import Movie from "@/types/Movie";
import MediaCard from "@/components/MediaCard";

const MovieCard = ({ item }: { item: Movie }) => {
  const formattedDate = item.release_date
    ? new Date(item.release_date).toLocaleDateString("en-us", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  return (
    <MediaCard
      link={`/movie/${item.id}`}
      title={item.title}
      posterPath={item.poster_path}
      voteAverage={item.vote_average}
      formattedDate={formattedDate}
      adult={item.adult}
    />
  );
};

export default MovieCard;
