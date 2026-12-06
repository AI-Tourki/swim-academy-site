import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

// 44px tall text field. Set aria-invalid and it turns red: one attribute for
// screen readers and styling, so they can't disagree.
export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-touch w-full min-w-0 rounded-xl border-2 border-input bg-card px-4 text-base text-card-foreground",
        "transition-all outline-none placeholder:text-muted-foreground",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
        className,
      )}
      {...props}
    />
  );
}
