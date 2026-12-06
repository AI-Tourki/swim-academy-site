"use client";

import { cn } from "@/lib/cn";

export type ChoiceOption = {
  value: string;
  label: string;
  hint?: string;
};

type ChoiceTileGroupProps = {
  labelledBy: string;
  value: string | null;
  onChange: (value: string) => void;
  options: ChoiceOption[];
  columns: 2 | 3;
};

// Pick exactly one of 2–3 options. Once chosen it cannot be emptied,
// like the app's SingleChoice (a ToggleGroup of aria-pressed buttons).
export function ChoiceTileGroup({ labelledBy, value, onChange, options, columns }: ChoiceTileGroupProps) {
  return (
    <div
      role="group"
      aria-labelledby={labelledBy}
      className={cn("grid w-full gap-2", columns === 3 ? "grid-cols-3" : "grid-cols-2")}
    >
      {options.map((option) => {
        const pressed = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={pressed}
            onClick={() => onChange(option.value)}
            className={cn(
              "flex min-h-tile flex-col items-center justify-center gap-0.5 rounded-xl border-2 border-border bg-card px-3 py-2 text-center text-card-foreground",
              "transition-all outline-none active:translate-y-px not-aria-pressed:hover:bg-muted",
              "focus-visible:ring-[3px] focus-visible:ring-ring/50",
              "aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground",
            )}
          >
            <span className="text-sm font-extrabold">{option.label}</span>
            {option.hint ? <span className="text-sm opacity-80">{option.hint}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
