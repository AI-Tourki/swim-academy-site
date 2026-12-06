import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

// The app is a 448px column; a marketing site needs room on desktop.
// Phones keep the system's 24px page padding.
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-6xl px-6 md:px-8", className)} {...props} />;
}
