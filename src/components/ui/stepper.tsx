import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

type StepperProps = {
  label: string;
  steps: string[];
  /** 0-based index of the step the user is on. */
  current: number;
  /** "Step 2 of 4", shown on phones where the step names are hidden. */
  progressText: string;
};

// Numbered circles joined by a line. Phones show circles + "Step 2 of 4: Season";
// from 640px up every step shows its name. aria-current marks where you are.
export function Stepper({ label, steps, current, progressText }: StepperProps) {
  return (
    <div className="flex flex-col gap-3">
      <ol aria-label={label} className="flex items-center gap-2">
        {steps.map((step, index) => {
          const done = index < current;
          const active = index === current;
          return (
            <li
              key={step}
              aria-current={active ? "step" : undefined}
              className="flex flex-1 items-center gap-2 last:flex-none"
            >
              <span
                className={cn(
                  "grid size-8 shrink-0 place-content-center rounded-full border-2 text-sm font-extrabold",
                  done && "border-primary bg-primary text-primary-foreground",
                  active && "border-primary bg-card text-foreground",
                  !done && !active && "border-border bg-card text-muted-foreground",
                )}
              >
                {done ? <Check aria-hidden="true" className="size-4" /> : index + 1}
              </span>
              <span
                className={cn(
                  "sr-only text-sm font-bold whitespace-nowrap sm:not-sr-only",
                  !active && "text-muted-foreground",
                )}
              >
                {step}
              </span>
              {index < steps.length - 1 ? (
                <span aria-hidden="true" className={cn("h-0.5 flex-1 rounded-full", done ? "bg-primary" : "bg-border")} />
              ) : null}
            </li>
          );
        })}
      </ol>
      <p className="text-sm font-bold sm:hidden">
        {progressText}: {steps[current]}
      </p>
    </div>
  );
}
