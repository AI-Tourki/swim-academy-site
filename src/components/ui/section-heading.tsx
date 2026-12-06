import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  id: string;
  title: string;
  body?: string;
  className?: string;
};

// Section titles: the system's 24px "hero" size on phones, larger from tablet up.
export function SectionHeading({ id, title, body, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-3", className)}>
      <h2 id={id} className="text-2xl font-extrabold text-balance md:text-4xl">
        {title}
      </h2>
      {body ? <p className="text-base text-muted-foreground md:text-lg">{body}</p> : null}
    </div>
  );
}
