"use client";

import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

type ChipProps = Omit<ComponentProps<"button">, "type"> & { selected: boolean };

// A pill you can switch on: aria-pressed tells screen readers it is on,
// and the same attribute drives the selected style (aria-pressed:…).
export function Chip({ selected, className, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "inline-flex h-touch items-center justify-center rounded-4xl border-2 border-border bg-card px-4 text-sm font-bold text-card-foreground",
        "transition-all outline-none select-none active:translate-y-px not-aria-pressed:hover:bg-muted",
        "focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground",
        className,
      )}
      {...props}
    />
  );
}

type ChipGroupProps = {
  label: string;
  options: { value: string; label: string }[];
  value: string | null;
  onChange: (value: string) => void;
};

// A labelled row of chips where one can be picked. Wraps onto new lines on phones.
export function ChipGroup({ label, options, value, onChange }: ChipGroupProps) {
  const labelId = useId();
  return (
    <div className="flex flex-col gap-2">
      <p id={labelId} className="text-sm font-extrabold">
        {label}
      </p>
      <div role="group" aria-labelledby={labelId} className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Chip key={option.value} selected={option.value === value} onClick={() => onChange(option.value)}>
            {option.label}
          </Chip>
        ))}
      </div>
    </div>
  );
}
