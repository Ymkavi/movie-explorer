"use client";

import { Button } from "@/components/ui/button";

interface MediaCalendarFooterProps {
  isDisabled: boolean;
  onSave: () => void;
  onReset: () => void;
}

const MediaCalendarFooter = ({
  isDisabled,
  onSave,
  onReset,
}: MediaCalendarFooterProps) => {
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

export default MediaCalendarFooter;
