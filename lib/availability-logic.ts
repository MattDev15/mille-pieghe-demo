import { AvailabilityDay, SlotStatus, TimeSlot } from "@/types/availability";

export function remainingCapacity(slotItem: TimeSlot): number {
  return slotItem.capacity - slotItem.booked;
}

export function getSlotStatus(slotItem: TimeSlot): SlotStatus {
  if (!slotItem.enabled) return "disabled";
  const remaining = remainingCapacity(slotItem);
  if (remaining <= 0) return "full";
  if (remaining === 1) return "last";
  return "available";
}

export const SLOT_STATUS_LABEL: Record<SlotStatus, string> = {
  available: "Disponibile",
  last: "Ultima disponibilità",
  full: "Esaurito",
  disabled: "Non disponibile",
};

export function isSlotSelectable(slotItem: TimeSlot): boolean {
  const status = getSlotStatus(slotItem);
  return status === "available" || status === "last";
}

export function getResourceAvailability(day: AvailabilityDay, resourceId: string) {
  return day.resources.find((r) => r.resourceId === resourceId);
}

export function isResourceOpen(day: AvailabilityDay, resourceId: string): boolean {
  const resource = getResourceAvailability(day, resourceId);
  if (!resource || !resource.enabled) return false;
  return resource.slots.some((s) => isSlotSelectable(s));
}

export function isAnyResourceOpen(day: AvailabilityDay): boolean {
  return day.resources.some((r) => r.enabled && r.slots.some((s) => isSlotSelectable(s)));
}

export function formatDateLong(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" });
}

export function formatDateShort(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("it-IT", { weekday: "short", day: "numeric", month: "short" });
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}
