import { AvailabilityDay, TimeSlot } from "@/types/availability";

function toISODate(d: Date): string {
  return d.toISOString().slice(0, 10);
}
function addDays(base: Date, days: number): Date {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}
function slot(id: string, start: string, end: string, capacity: number, booked: number, enabled = true): TimeSlot {
  return { id, start, end, capacity, booked, enabled };
}

// Ogni slot ha capacity 1 (un appuntamento alla volta per operatore) tranne
// dove si vuole simulare uno staff che segue più clienti in parallelo.
const maraSlotsTemplate = (): TimeSlot[] => [
  slot("m1", "09:00", "09:45", 1, 0),
  slot("m2", "09:45", "10:30", 1, 1),
  slot("m3", "10:30", "11:15", 1, 0),
  slot("m4", "15:00", "15:45", 1, 0),
  slot("m5", "15:45", "16:30", 1, 1),
  slot("m6", "16:30", "17:15", 1, 0),
  slot("m7", "17:15", "18:00", 1, 0),
];

const staffSlotsTemplate = (): TimeSlot[] => [
  slot("s1", "09:00", "10:00", 2, 0),
  slot("s2", "10:00", "11:00", 2, 1),
  slot("s3", "11:00", "12:00", 2, 2),
  slot("s4", "15:00", "16:00", 2, 0),
  slot("s5", "16:00", "17:00", 2, 1),
  slot("s6", "17:00", "18:00", 2, 0),
  slot("s7", "18:00", "19:00", 2, 0),
];

export function generateMockAvailability(): AvailabilityDay[] {
  const today = new Date();
  const days: AvailabilityDay[] = [];

  // Giorno 1 — tutto aperto, molte disponibilità
  days.push({
    date: toISODate(addDays(today, 0)),
    resources: [
      { resourceId: "mara", enabled: true, slots: maraSlotsTemplate() },
      { resourceId: "staff", enabled: true, slots: staffSlotsTemplate() },
    ],
  });

  // Giorno 2 — Mara quasi piena
  days.push({
    date: toISODate(addDays(today, 1)),
    resources: [
      {
        resourceId: "mara",
        enabled: true,
        slots: [
          slot("m1", "09:00", "09:45", 1, 1),
          slot("m2", "09:45", "10:30", 1, 1),
          slot("m3", "10:30", "11:15", 1, 1),
          slot("m4", "15:00", "15:45", 1, 0),
          slot("m5", "15:45", "16:30", 1, 1),
          slot("m6", "16:30", "17:15", 1, 1),
          slot("m7", "17:15", "18:00", 1, 1),
        ],
      },
      { resourceId: "staff", enabled: true, slots: staffSlotsTemplate() },
    ],
  });

  // Giorno 3 — un'ultima disponibilità da Mara
  days.push({
    date: toISODate(addDays(today, 2)),
    resources: [
      {
        resourceId: "mara",
        enabled: true,
        slots: [
          slot("m1", "09:00", "09:45", 1, 0),
          slot("m2", "09:45", "10:30", 1, 1),
          slot("m3", "10:30", "11:15", 1, 1),
          slot("m4", "15:00", "15:45", 1, 1),
          slot("m5", "15:45", "16:30", 2, 1), // capacity 2 → "ultima disponibilità"
          slot("m6", "16:30", "17:15", 1, 1),
          slot("m7", "17:15", "18:00", 1, 1),
        ],
      },
      { resourceId: "staff", enabled: true, slots: staffSlotsTemplate() },
    ],
  });

  // Giorno 4 — Mara al completo, solo staff disponibile
  days.push({
    date: toISODate(addDays(today, 3)),
    resources: [
      {
        resourceId: "mara",
        enabled: true,
        slots: maraSlotsTemplate().map((s) => ({ ...s, booked: s.capacity })),
      },
      { resourceId: "staff", enabled: true, slots: staffSlotsTemplate() },
    ],
  });

  // Giorno 5 — salone chiuso (lunedì, come da orari reali)
  days.push({
    date: toISODate(addDays(today, 4)),
    resources: [
      { resourceId: "mara", enabled: false, slots: maraSlotsTemplate() },
      { resourceId: "staff", enabled: false, slots: staffSlotsTemplate() },
    ],
  });

  // Giorno 6 — solo Mara disponibile
  days.push({
    date: toISODate(addDays(today, 5)),
    resources: [
      { resourceId: "mara", enabled: true, slots: maraSlotsTemplate() },
      { resourceId: "staff", enabled: false, slots: staffSlotsTemplate() },
    ],
  });

  // Giorno 7 — tutto aperto, buona disponibilità
  days.push({
    date: toISODate(addDays(today, 6)),
    resources: [
      { resourceId: "mara", enabled: true, slots: maraSlotsTemplate() },
      { resourceId: "staff", enabled: true, slots: staffSlotsTemplate() },
    ],
  });

  return days;
}
