import { CircleCheck } from "lucide-react";
import Link from "next/link";
import type { Ref } from "react";
import { NextLessonHero } from "@/components/brand/next-lesson-hero";
import { Button, buttonVariants } from "@/components/ui/button";
import type { BookingCopy } from "./types";

type BookingConfirmedProps = {
  t: BookingCopy["done"];
  date: string;
  time: string;
  badges: string[];
  homeHref: string;
  onBookAgain: () => void;
  headingRef: Ref<HTMLHeadingElement>;
};

// The finish line shows what the app's home screen would: the next lesson.
export function BookingConfirmed({ t, date, time, badges, homeHref, onBookAgain, headingRef }: BookingConfirmedProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 ref={headingRef} tabIndex={-1} className="flex items-center gap-2 text-2xl font-extrabold outline-none">
          <CircleCheck aria-hidden="true" className="size-7 shrink-0" />
          {t.title}
        </h2>
        <p className="text-muted-foreground">{t.body}</p>
      </div>
      <NextLessonHero eyebrow={t.eyebrow} date={date} time={time} badges={badges} />
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href={homeHref} className={buttonVariants()}>
          {t.home}
        </Link>
        <Button variant="outline" onClick={onBookAgain}>
          {t.again}
        </Button>
      </div>
    </div>
  );
}
