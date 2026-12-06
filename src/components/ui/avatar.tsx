import { cn } from "@/lib/cn";

// A child's first letter in a soft disc. Decorative: the name is always written next to it.
export function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-10 shrink-0 place-content-center rounded-full bg-secondary font-extrabold text-secondary-foreground",
        className,
      )}
    >
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}
