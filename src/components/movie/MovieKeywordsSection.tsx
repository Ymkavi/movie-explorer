import { Badge } from "@/components/ui/badge";
import Keyword from "@/types/Keyword";
import Link from "next/link";

const MovieKeywordsSection = ({ keywords }: { keywords: Keyword[] }) => {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-2">Keywords</h2>
      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword) => (
          <Badge key={keyword.id} variant="secondary" asChild>
            <Link href={`/movies?with_keywords=${keyword.id}`}>{keyword.name}</Link>
          </Badge>
        ))}
      </div>
    </section>
  );
};

export default MovieKeywordsSection;
