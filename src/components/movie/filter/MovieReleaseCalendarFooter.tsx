"use client";

import { Button } from "@/components/ui/button";

interface MovieReleaseCalendarFooterProps {
  isDisabled: boolean;
  onSave: () => void;
  onReset: () => void;
}

const MovieReleaseCalendarFooter = ({
  isDisabled,
  onSave,
  onReset,
}: MovieReleaseCalendarFooterProps) => {
  return (
    <div className="flex flex-col gap-1 w-full mt-2">
      <Button disabled={isDisabled} onClick={onSave}>
        Save
      </Button>
      <Button
        disabled={isDisabled}
        variant="secondary"
        onClick={onReset}
        className="w-full mt-2"
      >
        Reset
      </Button>
    </div>
  );
};

export default MovieReleaseCalendarFooter;
