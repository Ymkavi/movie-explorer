import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

interface AdultFilterProps {
  isChecked: boolean;
  onCheckedChange: (checked: boolean) => void;
  isDisabled: boolean;
}

const AdultFilter = ({ isChecked, onCheckedChange, isDisabled }: AdultFilterProps) => {
  return (
    <div className="flex items-center justify-between w-full">
      <Label htmlFor="include_adult">Include Adult?</Label>
      <Switch
        id="include_adult"
        disabled={isDisabled}
        checked={isChecked}
        onCheckedChange={onCheckedChange}
      />
    </div>
  );
};

export default AdultFilter;
