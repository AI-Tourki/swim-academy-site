import { KidCard } from "@/components/brand/kid-card";
import { NextLessonHero } from "@/components/brand/next-lesson-hero";
import { Avatar } from "@/components/ui/avatar";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Preview = Dictionary["family"]["preview"];

// A phone-shaped picture of the app's home screen, built from the real components.
// It is a picture, so the inside is hidden from screen readers and the figure gets a name.
export function AppPreview({ t }: { t: Preview }) {
  return (
    <figure className="mx-auto w-full max-w-[360px]">
      <figcaption className="sr-only">{t.label}</figcaption>
      <div
        aria-hidden="true"
        className="flex flex-col gap-6 rounded-[44px] border-[10px] border-card bg-background p-4 ring-1 ring-foreground/10"
      >
        <div className="flex items-center justify-between gap-3 px-2 pt-2">
          <div>
            <p className="text-sm text-muted-foreground">{t.app}</p>
            <p className="text-xl font-extrabold">{t.greeting}</p>
          </div>
          <Avatar name={t.greeting.split(/\s+/).at(-1) ?? ""} />
        </div>
        <NextLessonHero
          eyebrow={t.nextLesson}
          date={t.date}
          time={t.time}
          badges={t.children.map((child) => `${child.name} · ${child.group}`)}
        />
        <div className="flex flex-col gap-3">
          <p className="px-2 text-lg font-extrabold">{t.familyTitle}</p>
          {t.children.map((child) => (
            <KidCard key={child.name} name={child.name} badges={[child.group, child.slot]} />
          ))}
        </div>
      </div>
    </figure>
  );
}
