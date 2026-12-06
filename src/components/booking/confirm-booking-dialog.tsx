import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import type { BookingCopy } from "./types";

type ConfirmBookingDialogProps = {
  t: BookingCopy["dialog"];
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

// Phones: full-width buttons stacked, confirm first. Wider screens: side by side, confirm at the end.
export function ConfirmBookingDialog({ t, open, onCancel, onConfirm }: ConfirmBookingDialogProps) {
  return (
    <Dialog open={open} onClose={onCancel} title={t.title} description={t.body}>
      <div className="flex flex-col gap-3 sm:flex-row-reverse sm:justify-start">
        <Button onClick={onConfirm}>{t.confirm}</Button>
        <Button variant="outline" onClick={onCancel}>
          {t.cancel}
        </Button>
      </div>
    </Dialog>
  );
}
