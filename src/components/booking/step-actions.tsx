import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type StepActionsProps = {
  backLabel: string;
  nextLabel: string;
  /** Leave out on the first step: there is nowhere to go back to. */
  onBack?: () => void;
  onNext: () => void;
  nextDisabled?: boolean;
  /** The last step's button confirms instead of moving on, so it gets no arrow. */
  isFinal?: boolean;
};

// Phones: pinned to the bottom of the screen, in thumb reach. Tablet up: just under the step.
// -mx-6/px-6 lets the bar's background reach the screen edges past the page padding.
export function StepActions({ backLabel, nextLabel, onBack, onNext, nextDisabled, isFinal }: StepActionsProps) {
  return (
    <div className="sticky bottom-0 -mx-6 flex gap-3 border-t border-border bg-background/95 px-6 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:static md:mx-0 md:border-0 md:bg-transparent md:px-0 md:pb-0 md:backdrop-blur-none">
      {onBack ? (
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft aria-hidden="true" className="rtl:-scale-x-100" />
          {backLabel}
        </Button>
      ) : null}
      <Button className="flex-1 md:flex-none" disabled={nextDisabled} onClick={onNext}>
        {nextLabel}
        {isFinal ? null : <ArrowRight aria-hidden="true" className="rtl:-scale-x-100" />}
      </Button>
    </div>
  );
}
