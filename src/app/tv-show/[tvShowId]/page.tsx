import { Metadata } from "next";
import { getPageTitle } from "@/lib/utils";
import { getTvShowDetails } from "@/lib/tmdb";
import Link from "next/link";
import MediaSection from "@/components/MediaSection";
import KeywordsSection from "@/components/KeywordsSection";
import ProductionSection from "@/components/ProductionSection";
import RecommendationSection from "@/components/RecommendationSection";
import TvShowCard from "@/components/tv/TvShowCard";
import TvShowMainInfoSection from "@/components/tv/TvShowMainInfoSection";
import SeasonsSection from "@/components/tv/SeasonsSection";

interface TvShowPageProps {
  params: Promise<{ tvShowId: string }>;
}

export const generateMetadata = async ({
  params,
}: TvShowPageProps): Promise<Metadata> => {
  const { tvShowId } = await params;

  const tvShow = await getTvShowDetails(tvShowId);

  return { title: getPageTitle(tvShow.name, tvShow.first_air_date) };
};

const TvShowPage = async ({ params }: TvShowPageProps) => {
  const { tvShowId } = await params;

  const tvShow = await getTvShowDetails(tvShowId, [
    "credits",
    "images",
    "videos",
    "keywords",
    "recommendations",
  ]);

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <TvShowMainInfoSection tvShow={tvShow} />
      <SeasonsSection seasons={tvShow.seasons} />
      {tvShow.images && tvShow.videos && (
        <MediaSection
          posters={tvShow.images.posters}
          backdrops={tvShow.images.backdrops}
          videos={tvShow.videos.results}
        />
      )}
      {tvShow.keywords && (
        <KeywordsSection baseUrl="/tv-shows" keywords={tvShow.keywords.results} />
      )}
      <ProductionSection productionCompanies={tvShow.production_companies} />
      {tvShow.recommendations && (
        <RecommendationSection
          title="Recommended TV Shows"
          recommendations={tvShow.recommendations.results}
          CardComponent={TvShowCard}
        />
      )}
      {tvShow.homepage && (
        <section>
          <Link
            href={tvShow.homepage}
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

export default TvShowPage;
