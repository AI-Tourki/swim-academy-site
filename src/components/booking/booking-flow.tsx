"use client";

import { useEffect, useRef, useState } from "react";
import { Stepper } from "@/components/ui/stepper";
import { fillTemplate } from "@/i18n/fill-template";
import { calculatePrice } from "@/lib/pricing";
import type { Kid } from "@/types/booking";
import type { Season } from "@/types/season";
import { BookingConfirmed } from "./booking-confirmed";
import { ChildrenStep } from "./children-step";
import { ConfirmBookingDialog } from "./confirm-booking-dialog";
import { ReviewStep } from "./review-step";
import { ScheduleStep } from "./schedule-step";
import { SeasonStep } from "./season-step";
import { StepActions } from "./step-actions";
import type { BookingCopy, GroupItem, SeasonsCopy } from "./types";

type BookingFlowProps = {
  t: BookingCopy;
  groups: GroupItem[];
  seasons: SeasonsCopy;
  homeHref: string;
};

const REVIEW_STEP = 3;

// All booking state lives here, in plain useState: the steps only show it and
// report changes. Nothing is saved; a refresh starts over (no database yet).
export function BookingFlow({ t, groups, seasons, homeHref }: BookingFlowProps) {
  const [step, setStep] = useState(0);
  const [kids, setKids] = useState<Kid[]>([]);
  // Preselect the first open season: usually there is only one.
  const [seasonId, setSeasonId] = useState<Season | null>(
    () => seasons.items.find((item) => item.open)?.id ?? null,
  );
  const [dayId, setDayId] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);
  const nextKidId = useRef(1);

  // After a step change, move focus to the new heading. Keyboard and screen-reader
  // users then start at the top of the new step, and the page scrolls there too.
  // Skipped on first load so we don't steal focus from the page.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    headingRef.current?.focus();
  }, [step, confirmed]);

  const season = seasons.items.find((item) => item.id === seasonId);
  const day = t.schedule.days.find((item) => item.id === dayId);
  const groupName = (groupId: string) => groups.find((group) => group.id === groupId)?.name ?? "";

  const canContinue = [kids.length > 0, season !== undefined, day !== undefined && time !== null][step] ?? true;

  function goTo(next: number) {
    moveFocus.current = true;
    setStep(next);
  }

  function addKid(name: string, groupId: string) {
    setKids((current) => [...current, { id: `kid-${nextKidId.current++}`, name, groupId }]);
  }

  function confirmBooking() {
    moveFocus.current = true;
    setConfirmOpen(false);
    setConfirmed(true);
  }

  // Keep the children (a family books again next season), clear the rest.
  function bookAgain() {
    setDayId(null);
    setTime(null);
    setConfirmed(false);
    goTo(1);
  }

  if (confirmed && season && day && time) {
    return (
      <BookingConfirmed
        t={t.done}
        headingRef={headingRef}
        date={day.firstLesson}
        time={`${time} · ${season.name}`}
        badges={kids.map((kid) => `${kid.name} · ${groupName(kid.groupId)}`)}
        homeHref={homeHref}
        onBookAgain={bookAgain}
      />
    );
  }

  const copy = [t.children, t.season, t.schedule, t.review][step] ?? t.review;

  return (
    <div className="flex flex-col gap-8">
      <Stepper
        label={t.stepsLabel}
        steps={t.steps}
        current={step}
        progressText={fillTemplate(t.stepOf, { current: step + 1, total: t.steps.length })}
      />

      <section aria-labelledby="booking-step-title" className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 id="booking-step-title" ref={headingRef} tabIndex={-1} className="text-2xl font-extrabold outline-none">
            {copy.title}
          </h2>
          <p className="text-muted-foreground">{copy.body}</p>
        </div>

        {step === 0 ? (
          <ChildrenStep
            t={t.children}
            groups={groups}
            kids={kids}
            onAdd={addKid}
            onRemove={(id) => setKids((current) => current.filter((kid) => kid.id !== id))}
          />
        ) : null}
        {step === 1 ? <SeasonStep seasons={seasons} value={seasonId} onChange={setSeasonId} /> : null}
        {step === 2 ? (
          <ScheduleStep t={t.schedule} day={day} time={time} onDayChange={setDayId} onTimeChange={setTime} />
        ) : null}
        {step === REVIEW_STEP && season && day && time ? (
          <ReviewStep
            t={t.review}
            kidNames={kids.map((kid) => kid.name)}
            season={season}
            currency={seasons.currency}
            day={day}
            time={time}
            price={calculatePrice(season.price, kids.length)}
          />
        ) : null}
      </section>

      <StepActions
        backLabel={t.back}
        nextLabel={step < REVIEW_STEP ? t.next : t.review.confirm}
        onBack={step > 0 ? () => goTo(step - 1) : undefined}
        onNext={step < REVIEW_STEP ? () => goTo(step + 1) : () => setConfirmOpen(true)}
        nextDisabled={!canContinue}
        isFinal={step === REVIEW_STEP}
      />

      <ConfirmBookingDialog
        t={t.dialog}
        open={confirmOpen}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmBooking}
      />
    </div>
  );
}
