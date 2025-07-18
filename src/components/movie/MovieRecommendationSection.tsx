import MovieCard from "@/components/movie/MovieCard";
import Movie from "@/types/Movie";

const MovieRecommendationSection = ({
  recommendations,
}: {
  recommendations: Movie[];
}) => {
  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Recommended Movies</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {recommendations.slice(0, 10).map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default MovieRecommendationSection;
