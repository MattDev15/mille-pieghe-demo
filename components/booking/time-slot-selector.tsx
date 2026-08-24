"use client";

import clsx from "clsx";
import { TimeSlot } from "@/types/availability";
import { getSlotStatus, isSlotSelectable, remainingCapacity } from "@/lib/availability-logic";
import { StatusBadge } from "@/components/ui/status-badge";

export function TimeSlotSelector({ slots, selectedId, onSelect }: { slots: TimeSlot[]; selectedId?: string; onSelect: (slot: TimeSlot) => void }) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {slots.map((slot) => {
        const status = getSlotStatus(slot);
        const selectable = isSlotSelectable(slot);
        const selected = selectedId === slot.id;
        return (
          <button
            key={slot.id}
            type="button"
            disabled={!selectable}
            onClick={() => selectable && onSelect(slot)}
            aria-pressed={selected}
            className={clsx(
              "flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors",
              !selectable && "cursor-not-allowed opacity-60",
              selected ? "border-rose bg-rose/10 ring-1 ring-rose" : "border-line bg-white/60",
              selectable && !selected && "hover:border-rose-light"
            )}
          >
            <span>
              <span className={clsx("block font-semibold", selected ? "text-rose-dark" : "text-charcoal")}>{slot.start}–{slot.end}</span>
              {status !== "full" && status !== "disabled" && remainingCapacity(slot) > 1 && (
                <span className="text-xs text-charcoal-soft">{remainingCapacity(slot)} posti rimasti</span>
              )}
            </span>
            <StatusBadge status={status} />
          </button>
        );
      })}
    </div>
  );
}
