"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { KidCard } from "@/components/brand/kid-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChoiceTileGroup } from "@/components/ui/choice-tile-group";
import { Input } from "@/components/ui/input";
import { fillTemplate } from "@/i18n/fill-template";
import type { Kid } from "@/types/booking";
import type { BookingCopy, GroupItem } from "./types";

type ChildrenStepProps = {
  t: BookingCopy["children"];
  groups: GroupItem[];
  kids: Kid[];
  onAdd: (name: string, groupId: string) => void;
  onRemove: (id: string) => void;
};

// The grade tiles ARE the groups (each group covers a band of grades), so picking
// a grade places the child in a group with no extra lookup.
export function ChildrenStep({ t, groups, kids, onAdd, onRemove }: ChildrenStepProps) {
  const [name, setName] = useState("");
  const [groupId, setGroupId] = useState<string | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const id = useId();

  const nameMissing = name.trim() === "";
  const nameInvalid = showErrors && nameMissing;
  const gradeInvalid = showErrors && groupId === null;

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <form
          noValidate
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (nameMissing || groupId === null) {
              setShowErrors(true);
              return;
            }
            onAdd(name.trim(), groupId);
            setName("");
            setGroupId(null);
            setShowErrors(false);
          }}
        >
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-name`} className="text-sm font-extrabold">
              {t.nameLabel}
            </label>
            <Input
              id={`${id}-name`}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t.namePlaceholder}
              autoComplete="off"
              maxLength={40}
              aria-invalid={nameInvalid}
              aria-describedby={nameInvalid ? `${id}-name-error` : undefined}
            />
            {nameInvalid ? (
              <p id={`${id}-name-error`} className="text-sm font-bold text-destructive">
                {t.nameError}
              </p>
            ) : null}
          </div>
          <div className="flex flex-col gap-2">
            <p id={`${id}-grade`} className="text-sm font-extrabold">
              {t.gradeLabel}
            </p>
            <ChoiceTileGroup
              labelledBy={`${id}-grade`}
              value={groupId}
              onChange={setGroupId}
              columns={3}
              options={groups.map((group) => ({ value: group.id, label: group.grades, hint: group.ages }))}
            />
            {gradeInvalid ? <p className="text-sm font-bold text-destructive">{t.gradeError}</p> : null}
          </div>
          <Button type="submit" variant="secondary" className="sm:self-start">
            <Plus aria-hidden="true" />
            {t.add}
          </Button>
        </form>
      </Card>

      <div aria-live="polite" className="flex flex-col gap-3">
        {kids.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t.empty}</p>
        ) : (
          <>
            <ul className="flex flex-col gap-3">
              {kids.map((kid) => {
                const group = groups.find((item) => item.id === kid.groupId);
                return (
                  <li key={kid.id}>
                    <KidCard
                      name={kid.name}
                      badges={group ? [group.name, group.grades] : []}
                      onRemove={() => onRemove(kid.id)}
                      removeLabel={fillTemplate(t.remove, { name: kid.name })}
                    />
                  </li>
                );
              })}
            </ul>
            <p className="text-sm text-muted-foreground">{t.siblingHint}</p>
          </>
        )}
      </div>
    </div>
  );
}
