"use client";

import { useWizardStore } from "@/hooks/use-wizard-store";
import { useAvailabilityStore } from "@/hooks/use-availability-store";
import { WizardNav } from "@/components/booking/wizard-controls";
import { TimeSlotSelector } from "@/components/booking/time-slot-selector";
import { staff } from "@/data/staff";
import { formatDateLong, getResourceAvailability, isSlotSelectable } from "@/lib/availability-logic";

export function StepSlot({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { draft, setDraft } = useWizardStore();
  const getDay = useAvailabilityStore((s) => s.getDay);
  const day = draft.requestedDate ? getDay(draft.requestedDate) : undefined;
  if (!day) return null;

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-charcoal md:text-3xl">Scegli l&apos;orario</h2>
      <p className="mt-1.5 text-sm capitalize text-charcoal-soft">{formatDateLong(day.date)}</p>

      <div className="mt-6 space-y-6">
        {draft.resourceId ? (
          <div>
            <p className="text-sm font-semibold text-charcoal">{draft.resourceLabel}</p>
            <div className="mt-2">
              <TimeSlotSelector
                slots={getResourceAvailability(day, draft.resourceId)?.slots ?? []}
                selectedId={draft.requestedTimeSlotId}
                onSelect={(slot) =>
                  setDraft({ requestedTimeSlotId: slot.id, requestedTimeSlotLabel: `${slot.start}–${slot.end}` })
                }
              />
            </div>
          </div>
        ) : (
          staff.map((s) => {
            const avail = getResourceAvailability(day, s.id);
            if (!avail || !avail.enabled) return null;
            const anySelectable = avail.slots.some((sl) => isSlotSelectable(sl));
            if (!anySelectable) return null;
            return (
              <div key={s.id}>
                <p className="text-sm font-semibold text-charcoal">{s.name}</p>
                <div className="mt-2">
                  <TimeSlotSelector
                    slots={avail.slots}
                    selectedId={draft.requestedTimeSlotId}
                    onSelect={(slot) =>
                      setDraft({
                        resourceId: s.id,
                        resourceLabel: s.name,
                        requestedTimeSlotId: slot.id,
                        requestedTimeSlotLabel: `${slot.start}–${slot.end}`,
                      })
                    }
                  />
                </div>
              </div>
            );
          })
        )}
      </div>

      <WizardNav onNext={onNext} onBack={onBack} nextDisabled={!draft.requestedTimeSlotId} />
    </div>
  );
}
