import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

// Phones only: the one main action, pinned in the thumb zone.
// The footer adds bottom padding on phones so this never covers content.
export function MobileBookBar({ label, href }: { label: string; href: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 px-6 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <Link href={href} className={cn(buttonVariants({ size: "touch" }), "w-full")}>
        {label}
      </Link>
    </div>
  );
}
