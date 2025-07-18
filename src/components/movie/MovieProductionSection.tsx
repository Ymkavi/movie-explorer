import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { getLogoImageUrl } from "@/lib/image";
import FallbackImage from "@/components/FallbackImage";
import { ProductionCompany } from "@/types/Movie";

const MovieProductionSection = ({
  productionCompanies,
}: {
  productionCompanies: ProductionCompany[];
}) => {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-2">Production</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {productionCompanies.map((company) => (
          <Card
            key={company.id}
            className="flex items-center gap-4 p-4 sm:flex-row flex-col text-center sm:text-left"
          >
            {company.logo_path && (
              <CardHeader className="p-0 w-16 h-16 flex items-center justify-center">
                <FallbackImage
                  src={getLogoImageUrl(company.logo_path, "w500")}
                  alt={company.name}
                  width={500}
                  height={500}
                  className="object-cover"
                />
              </CardHeader>
            )}
            <CardContent className="p-0">
              <p className="font-medium">{company.name}</p>
              {company.origin_country && (
                <p className="text-sm text-muted-foreground">{company.origin_country}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default MovieProductionSection;
