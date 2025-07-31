import { ComponentType } from "react";

interface RecommendationSectionProps<T extends { id: string | number }> {
  recommendations: T[];
  CardComponent: ComponentType<{ item: T }>;
  title?: string;
}

const RecommendationSection = <T extends { id: string | number }>({
  recommendations,
  CardComponent,
  title = "Recommendations",
}: RecommendationSectionProps<T>) => {
  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {recommendations.slice(0, 10).map((item) => (
          <CardComponent key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default RecommendationSection;
