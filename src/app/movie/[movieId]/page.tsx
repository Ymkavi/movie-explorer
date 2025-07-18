import { getMovieDetails } from "@/lib/tmdb";
import { Metadata } from "next";
import Link from "next/link";
import MovieMainInfoSection from "@/components/movie/MovieMainInfoSection";
import MovieCastSection from "@/components/movie/MovieCastSection";
import MovieKeywordsSection from "@/components/movie/MovieKeywordsSection";
import MovieProductionSection from "@/components/movie/MovieProductionSection";
import MovieRecommendationSection from "@/components/movie/MovieRecommendationSection";
import MovieMediaSection from "@/components/movie/MovieMediaSection";

const getMovieTitle = (title: string, releaseDate: string) => {
  return `${title} (${new Date(releaseDate).getFullYear()})`;
};

interface MoviePageProps {
  params: Promise<{ movieId: string }>;
}

export const generateMetadata = async ({ params }: MoviePageProps): Promise<Metadata> => {
  const { movieId } = await params;

  const movie = await getMovieDetails(movieId);

  return { title: getMovieTitle(movie.title, movie.release_date) };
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
      <MovieMainInfoSection
        header={getMovieTitle(movie.title, movie.release_date)}
        movie={movie}
      />
      {movie.credits && <MovieCastSection cast={movie.credits.cast} />}
      {movie.images && movie.videos && (
        <MovieMediaSection
          posters={movie.images.posters}
          backdrops={movie.images.backdrops}
          videos={movie.videos.results}
        />
      )}
      {movie.keywords && <MovieKeywordsSection keywords={movie.keywords.keywords} />}
      <MovieProductionSection productionCompanies={movie.production_companies} />
      {movie.recommendations && (
        <MovieRecommendationSection recommendations={movie.recommendations.results} />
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
