"use client";

import ReleaseDatePicker from "@/components/ReleaseDatePicker";
import { Label } from "@/components/ui/label";
import { tvShowFilterParams } from "@/lib/tvShowFilterParams";
import { useQueryState } from "nuqs";
import { useTransition } from "react";

const TvShowAirDatesFilter = () => {
  const [isPending, startTransition] = useTransition();

  const options = { shallow: false, startTransition };

  const [fromDate, setFromDate] = useQueryState(
    "air_date.gte",
    tvShowFilterParams["air_date.gte"].withOptions(options)
  );

  const [toDate, setToDate] = useQueryState(
    "air_date.lte",
    tvShowFilterParams["air_date.lte"].withOptions(options)
  );

  return (
    <div className="flex flex-col gap-3">
      <Label>Air Dates</Label>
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

export default TvShowAirDatesFilter;
