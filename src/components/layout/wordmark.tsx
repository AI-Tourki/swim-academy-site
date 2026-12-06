import Link from "next/link";
import { cn } from "@/lib/cn";

type WordmarkProps = {
  href: string;
  className?: string;
};

// No logo file exists yet: the brand is "Swim Academy" in Nunito 800,
// kept in Latin type on the Arabic page too.
export function Wordmark({ href, className }: WordmarkProps) {
  return (
    <Link
      href={href}
      lang="en"
      dir="ltr"
      className={cn(
        "rounded-md font-wordmark text-lg font-extrabold outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className,
      )}
    >
      Swim Academy
    </Link>
  );
}
