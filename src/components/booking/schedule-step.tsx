import { CalendarDays } from "lucide-react";
import { ChipGroup } from "@/components/ui/chip";
import { fillTemplate } from "@/i18n/fill-template";
import type { BookingCopy, DayOption } from "./types";

type ScheduleStepProps = {
  t: BookingCopy["schedule"];
  day: DayOption | undefined;
  time: string | null;
  onDayChange: (dayId: string) => void;
  onTimeChange: (time: string) => void;
};

export function ScheduleStep({ t, day, time, onDayChange, onTimeChange }: ScheduleStepProps) {
  return (
    <div className="flex flex-col gap-6">
      <ChipGroup
        label={t.dayLabel}
        options={t.days.map((option) => ({ value: option.id, label: option.label }))}
        value={day?.id ?? null}
        onChange={onDayChange}
      />
      <ChipGroup
        label={t.timeLabel}
        options={t.times.map((option) => ({ value: option, label: option }))}
        value={time}
        onChange={onTimeChange}
      />
      {/* Height reserved so the buttons below don't jump when the date appears. */}
      <p aria-live="polite" className="flex min-h-6 items-center gap-2 text-sm font-bold">
        {day ? (
          <>
            <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
            {fillTemplate(t.firstLesson, { date: day.firstLesson })}
          </>
        ) : null}
      </p>
    </div>
  );
}
