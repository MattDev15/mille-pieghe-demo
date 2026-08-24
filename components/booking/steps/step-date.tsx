"use client";

import { useWizardStore } from "@/hooks/use-wizard-store";
import { useAvailabilityStore } from "@/hooks/use-availability-store";
import { WizardNav } from "@/components/booking/wizard-controls";
import { formatDateShort, isResourceOpen, isAnyResourceOpen } from "@/lib/availability-logic";
import clsx from "clsx";

export function StepDate({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { draft, setDraft } = useWizardStore();
  const days = useAvailabilityStore((s) => s.days);

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-charcoal md:text-3xl">Quando vuoi venire?</h2>
      <p className="mt-1.5 text-sm text-charcoal-soft">Ti mostreremo subito gli orari realmente disponibili.</p>

      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {days.map((day) => {
          const open = draft.resourceId ? isResourceOpen(day, draft.resourceId) : isAnyResourceOpen(day);
          const selected = draft.requestedDate === day.date;
          return (
            <button
              key={day.date}
              type="button"
              disabled={!open}
              onClick={() =>
                setDraft({ requestedDate: day.date, requestedTimeSlotId: undefined, requestedTimeSlotLabel: undefined })
              }
              aria-pressed={selected}
              className={clsx(
                "rounded-2xl border px-3 py-4 text-center capitalize transition-colors",
                !open && "cursor-not-allowed opacity-40",
                selected ? "border-rose bg-rose/10 ring-1 ring-rose" : "border-line bg-white/60 hover:border-rose-light"
              )}
            >
              <p className={clsx("text-sm font-semibold", selected ? "text-rose-dark" : "text-charcoal")}>{formatDateShort(day.date)}</p>
              {!open && <p className="mt-0.5 text-[11px] text-charcoal-soft">Chiuso</p>}
            </button>
          );
        })}
      </div>

      <WizardNav onNext={onNext} onBack={onBack} nextDisabled={!draft.requestedDate} />
    </div>
  );
}
