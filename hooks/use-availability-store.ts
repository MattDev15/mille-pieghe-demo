"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AvailabilityDay, TimeSlot } from "@/types/availability";
import { generateMockAvailability } from "@/data/availability";

type AvailabilityState = {
  days: AvailabilityDay[];
  getDay: (date: string) => AvailabilityDay | undefined;
  toggleResourceDay: (date: string, resourceId: string, enabled: boolean) => void;
  toggleSlot: (date: string, resourceId: string, slotId: string, enabled: boolean) => void;
  updateSlotCapacity: (date: string, resourceId: string, slotId: string, capacity: number) => void;
  incrementBooked: (date: string, resourceId: string, slotId: string) => void;
};

function mapSlots(slots: TimeSlot[], slotId: string, fn: (s: TimeSlot) => TimeSlot): TimeSlot[] {
  return slots.map((s) => (s.id === slotId ? fn(s) : s));
}

export const useAvailabilityStore = create<AvailabilityState>()(
  persist(
    (set, get) => ({
      days: generateMockAvailability(),

      getDay: (date) => get().days.find((d) => d.date === date),

      toggleResourceDay: (date, resourceId, enabled) =>
        set((state) => ({
          days: state.days.map((d) =>
            d.date !== date
              ? d
              : {
                  ...d,
                  resources: d.resources.map((r) =>
                    r.resourceId === resourceId ? { ...r, enabled } : r
                  ),
                }
          ),
        })),

      toggleSlot: (date, resourceId, slotId, enabled) =>
        set((state) => ({
          days: state.days.map((d) =>
            d.date !== date
              ? d
              : {
                  ...d,
                  resources: d.resources.map((r) =>
                    r.resourceId !== resourceId
                      ? r
                      : { ...r, slots: mapSlots(r.slots, slotId, (s) => ({ ...s, enabled })) }
                  ),
                }
          ),
        })),

      updateSlotCapacity: (date, resourceId, slotId, capacity) =>
        set((state) => ({
          days: state.days.map((d) =>
            d.date !== date
              ? d
              : {
                  ...d,
                  resources: d.resources.map((r) =>
                    r.resourceId !== resourceId
                      ? r
                      : { ...r, slots: mapSlots(r.slots, slotId, (s) => ({ ...s, capacity })) }
                  ),
                }
          ),
        })),

      incrementBooked: (date, resourceId, slotId) =>
        set((state) => ({
          days: state.days.map((d) =>
            d.date !== date
              ? d
              : {
                  ...d,
                  resources: d.resources.map((r) =>
                    r.resourceId !== resourceId
                      ? r
                      : {
                          ...r,
                          slots: mapSlots(r.slots, slotId, (s) => ({
                            ...s,
                            booked: Math.min(s.capacity, s.booked + 1),
                          })),
                        }
                  ),
                }
          ),
        })),
    }),
    { name: "mp-availability-store" }
  )
);
