"use client";

import ReleaseDatePicker from "@/components/ReleaseDatePicker";
import { Label } from "@/components/ui/label";
import { tvShowFilterParams } from "@/lib/tvShowFilterParams";
import { useQueryState } from "nuqs";
import { useTransition } from "react";

const TvShowFirstAirDatesFilter = () => {
  const [isPending, startTransition] = useTransition();

  const options = { shallow: false, startTransition };

  const [fromDate, setFromDate] = useQueryState(
    "first_air_date.gte",
    tvShowFilterParams["first_air_date.gte"].withOptions(options)
  );

  const [toDate, setToDate] = useQueryState(
    "first_air_date.lte",
    tvShowFilterParams["first_air_date.lte"].withOptions(options)
  );

  return (
    <div className="flex flex-col gap-3">
      <Label>First Air Dates</Label>
      <ReleaseDatePicker
        label="from"
        initialDate={fromDate ?? undefined}
        onDateChange={(date) => setFromDate(date ?? null)}
        isDisabled={isPending}
      />
      <ReleaseDatePicker
        label="to"
        initialDate={toDate ?? undefined}
        onDateChange={(date) => setToDate(date ?? null)}
        isDisabled={isPending}
      />
    </div>
  );
};

export default TvShowFirstAirDatesFilter;
