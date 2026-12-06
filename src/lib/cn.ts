import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Joins class names and lets a later Tailwind class win over an earlier one,
// so a caller's className can override a component's default.
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
