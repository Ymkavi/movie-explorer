"use client";

import { useTransition } from "react";
import { useQueryState } from "nuqs";
import { Label } from "@/components/ui/label";
import { movieFilterParams } from "@/lib/movieFilterParams";
import ReleaseDatePicker from "@/components/ReleaseDatePicker";

const MovieReleaseRangeFilter = () => {
  const [isPending, startTransition] = useTransition();

  const [fromDate, setFromDate] = useQueryState(
    "release_date.gte",
    movieFilterParams["release_date.gte"].withOptions({ shallow: false, startTransition })
  );

  const [toDate, setToDate] = useQueryState(
    "release_date.lte",
    movieFilterParams["release_date.lte"].withOptions({ shallow: false, startTransition })
  );

  return (
    <div className="flex flex-col gap-3">
      <Label>Release Dates</Label>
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

export default MovieReleaseRangeFilter;
