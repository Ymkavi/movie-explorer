import { getMovieDetails } from "@/lib/tmdb";
import { Metadata } from "next";
import Link from "next/link";
import MovieMainInfoSection from "@/components/movie/MovieMainInfoSection";
import MovieCastSection from "@/components/movie/MovieCastSection";
import KeywordsSection from "@/components/KeywordsSection";
import ProductionSection from "@/components/ProductionSection";
import RecommendationSection from "@/components/RecommendationSection";
import MediaSection from "@/components/MediaSection";
import { getPageTitle } from "@/lib/utils";
import MovieCard from "@/components/movie/MovieCard";

interface MoviePageProps {
  params: Promise<{ movieId: string }>;
}

export const generateMetadata = async ({ params }: MoviePageProps): Promise<Metadata> => {
  const { movieId } = await params;

  const movie = await getMovieDetails(movieId);

  return { title: getPageTitle(movie.title, movie.release_date) };
};

const MoviePage = async ({ params }: MoviePageProps) => {
  const { movieId } = await params;

  const movie = await getMovieDetails(movieId, [
    "credits",
    "recommendations",
    "keywords",
    "images",
    "videos",
  ]);

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <MovieMainInfoSection movie={movie} />
      {movie.credits && <MovieCastSection cast={movie.credits.cast} />}
      {movie.images && movie.videos && (
        <MediaSection
          posters={movie.images.posters}
          backdrops={movie.images.backdrops}
          videos={movie.videos.results}
        />
      )}
      {movie.keywords && (
        <KeywordsSection baseUrl="/movies" keywords={movie.keywords.keywords} />
      )}
      <ProductionSection productionCompanies={movie.production_companies} />
      {movie.recommendations && (
        <RecommendationSection
          title="Recommended Movies"
          recommendations={movie.recommendations.results}
          CardComponent={MovieCard}
        />
      )}
      {movie.homepage && (
        <section>
          <Link
            href={movie.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Visit Official Homepage →
          </Link>
        </section>
      )}
    </main>
  );
};

export default MoviePage;
