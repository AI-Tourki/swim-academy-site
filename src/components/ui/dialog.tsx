"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  children: ReactNode;
};

// The browser's own <dialog>, opened with showModal(). That gives us for free:
// focus moves inside and stays there, Esc closes it, the page behind is inert,
// and it sits above everything (no z-index fights). React only says open or closed.
export function Dialog({ open, onClose, title, description, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      // Fires for Esc and for close(): keeps React's `open` in step with the browser.
      onClose={onClose}
      // A click on the dim backdrop lands on <dialog> itself; clicks inside land on the div.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      // Tailwind's reset sets margin: 0, which un-centres a dialog; m-auto puts it back.
      className="m-auto w-[calc(100%-3rem)] max-w-sm rounded-2xl bg-card text-card-foreground ring-1 ring-foreground/10 backdrop:bg-pool-teal/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col gap-4 p-6">
        <h2 id={titleId} className="text-xl font-extrabold">
          {title}
        </h2>
        <p id={descriptionId} className="text-sm text-muted-foreground">
          {description}
        </p>
        {children}
      </div>
    </dialog>
  );
}
