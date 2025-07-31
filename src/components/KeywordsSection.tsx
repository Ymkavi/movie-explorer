import { Badge } from "@/components/ui/badge";
import Keyword from "@/types/Keyword";
import Link from "next/link";

interface KeywordsSectionProps {
  keywords: Keyword[];
  baseUrl: string;
}

const KeywordsSection = ({ keywords, baseUrl }: KeywordsSectionProps) => {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-2">Keywords</h2>
      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword) => (
          <Badge key={keyword.id} variant="secondary" asChild>
            <Link href={`${baseUrl}?with_keywords=${keyword.id}`}>{keyword.name}</Link>
          </Badge>
        ))}
      </div>
    </section>
  );
};

export default KeywordsSection;
