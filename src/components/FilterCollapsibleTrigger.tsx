import { Button } from "@/components/ui/button";
import { CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronsUpDown } from "lucide-react";

const FilterCollapsibleTrigger = ({ label }: { label: string }) => {
  return (
    <div className="flex items-center justify-between w-full">
      <h2 className="text-lg font-semibold mb-2">{label}</h2>
      <CollapsibleTrigger asChild>
        <Button variant="ghost" size="icon" className="size-8">
          <ChevronsUpDown />
          <span className="sr-only">Toggle</span>
        </Button>
      </CollapsibleTrigger>
    </div>
  );
};

export default FilterCollapsibleTrigger;
