"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import MovieReleaseCalendarFooter from "@/components/movie/filter/MovieReleaseCalendarFooter";

interface ReleaseDatePickerProps {
  label: string;
  initialDate: Date | undefined;
  onDateChange: (date: Date | undefined) => void;
  isDisabled: boolean;
}

const ReleaseDatePicker = ({
  label,
  initialDate,
  onDateChange,
  isDisabled,
}: ReleaseDatePickerProps) => {
  const [isOpened, setIsOpened] = useState(false);
  const previousDateRef = useRef(initialDate);
  const [date, setDate] = useState<Date | undefined>(initialDate);

  const id = `${label}-date`;

  const handleSave = () => {
    previousDateRef.current = date;
    setIsOpened(false);
    onDateChange(date);
  };

  const handleReset = () => {
    previousDateRef.current = undefined;
    setDate(undefined);
    onDateChange(undefined);
  };

  useEffect(() => {
    if (!isOpened) {
      setDate(previousDateRef.current);
    }
  }, [isOpened]);

  return (
    <div className="flex items-center justify-between">
      <Label htmlFor={id} className="font-normal">
        {label}
      </Label>
      <Popover open={isOpened} onOpenChange={setIsOpened}>
        <PopoverTrigger disabled={isDisabled} asChild>
          <Button
            variant="outline"
            id={id}
            className="w-30 h-6 justify-between font-normal"
          >
            {date ? date.toLocaleDateString() : "Select date"}
            <ChevronDownIcon />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            timeZone="UTC"
            captionLayout="dropdown"
            disabled={isDisabled}
            footer={
              <MovieReleaseCalendarFooter
                isDisabled={isDisabled}
                onSave={handleSave}
                onReset={handleReset}
              />
            }
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default ReleaseDatePicker;
