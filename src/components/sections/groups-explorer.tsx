"use client";

import { CircleCheck } from "lucide-react";
import { useState } from "react";
import { Card, CardTitle } from "@/components/ui/card";
import { ChoiceTileGroup } from "@/components/ui/choice-tile-group";
import { fillTemplate } from "@/i18n/fill-template";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { GroupCard } from "./group-card";

// The only client component on the page: pick a grade, the matching group lights up.
export function GroupsExplorer({ t }: { t: Dictionary["groups"] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const match = t.items.find((group) => group.id === selectedId);

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-5 lg:items-start">
      <Card className="lg:sticky lg:top-24 lg:col-span-2">
        <CardTitle>{t.finder.title}</CardTitle>
        <p id="group-finder-question" className="text-sm font-extrabold">
          {t.finder.question}
        </p>
        <ChoiceTileGroup
          labelledBy="group-finder-question"
          value={selectedId}
          onChange={setSelectedId}
          columns={3}
          options={t.items.map((group) => ({ value: group.id, label: group.grades, hint: group.ages }))}
        />
        {/* Reserved height keeps the cards below from jumping when the text changes. */}
        <p aria-live="polite" className="flex min-h-12 items-start gap-2 text-sm">
          {match ? (
            <>
              <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              <span className="font-bold">{fillTemplate(t.finder.result, { group: match.name })}</span>
            </>
          ) : (
            <span className="text-muted-foreground">{t.finder.prompt}</span>
          )}
        </p>
      </Card>
      <ul className="grid gap-4 md:grid-cols-3 lg:col-span-3 lg:grid-cols-1">
        {t.items.map((group) => (
          <li key={group.id}>
            <GroupCard
              group={group}
              highlighted={group.id === selectedId}
              fitsLabel={t.finder.fits}
              levelLabel={fillTemplate(t.levelLabel, { level: group.level })}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
