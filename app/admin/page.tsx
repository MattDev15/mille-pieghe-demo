"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { useBookingStore } from "@/hooks/use-booking-store";
import { useAvailabilityStore } from "@/hooks/use-availability-store";
import { STATUS_LABELS } from "@/types/booking";
import { staff } from "@/data/staff";
import { formatDateLong, getSlotStatus, SLOT_STATUS_LABEL } from "@/lib/availability-logic";
import clsx from "clsx";

export default function AdminPage() {
  const bookings = useBookingStore((s) => s.bookings);
  const days = useAvailabilityStore((s) => s.days);
  const toggleSlot = useAvailabilityStore((s) => s.toggleSlot);
  const [selectedDate, setSelectedDate] = useState(days[0]?.date);
  const day = days.find((d) => d.date === selectedDate);

  return (
    <Container className="py-8 md:py-12">
      <div className="mb-6 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-charcoal">
        Area dimostrativa — nessuna autenticazione reale è attiva.
      </div>

      <h1 className="font-display text-3xl font-semibold text-charcoal md:text-4xl">Prenotazioni</h1>

      {bookings.length === 0 ? (
        <p className="mt-6 text-sm text-charcoal-soft">Nessuna prenotazione ancora. Prova a prenotare da /prenota.</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-charcoal-soft">
                <th className="py-2 pr-3">Cliente</th>
                <th className="py-2 pr-3">Servizio</th>
                <th className="py-2 pr-3">Operatore</th>
                <th className="py-2 pr-3">Data</th>
                <th className="py-2 pr-3">Orario</th>
                <th className="py-2 pr-3">Stato</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b border-line/60">
                  <td className="py-2.5 pr-3 font-medium text-charcoal">{b.customerName}</td>
                  <td className="py-2.5 pr-3 text-charcoal-soft">{b.serviceLabel}</td>
                  <td className="py-2.5 pr-3 text-charcoal-soft">{b.resourceLabel ?? "—"}</td>
                  <td className="py-2.5 pr-3 text-charcoal-soft">{b.requestedDate}</td>
                  <td className="py-2.5 pr-3 text-charcoal-soft">{b.requestedTimeSlotLabel}</td>
                  <td className="py-2.5 pr-3">
                    <span className="rounded-full bg-rose/10 px-2.5 py-1 text-xs font-semibold text-rose-dark">{STATUS_LABELS[b.status]}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="mt-10 font-display text-2xl font-semibold text-charcoal">Gestione disponibilità</h2>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {days.map((d) => (
          <button
            key={d.date}
            onClick={() => setSelectedDate(d.date)}
            className={clsx(
              "shrink-0 rounded-xl border px-4 py-2.5 text-sm font-medium capitalize transition-colors",
              d.date === selectedDate ? "border-rose bg-rose text-cream" : "border-line bg-white/60 text-charcoal hover:border-rose-light"
            )}
          >
            {formatDateLong(d.date)}
          </button>
        ))}
      </div>

      {day && (
        <div className="mt-6 space-y-6">
          {staff.map((s) => {
            const avail = day.resources.find((r) => r.resourceId === s.id);
            if (!avail) return null;
            return (
              <section key={s.id}>
                <h3 className="font-display text-xl font-semibold text-charcoal">{s.name}</h3>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {avail.slots.map((slot) => {
                    const status = getSlotStatus(slot);
                    return (
                      <div key={slot.id} className="flex items-center justify-between rounded-xl border border-line bg-white/60 p-3.5">
                        <div>
                          <p className="font-semibold text-charcoal">{slot.start}–{slot.end}</p>
                          <p className="text-xs text-charcoal-soft">{slot.booked} / {slot.capacity} · {SLOT_STATUS_LABEL[status]}</p>
                        </div>
                        <button
                          role="switch"
                          aria-checked={slot.enabled}
                          onClick={() => toggleSlot(day.date, s.id, slot.id, !slot.enabled)}
                          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${slot.enabled ? "bg-rose" : "bg-charcoal/15"}`}
                        >
                          <span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${slot.enabled ? "translate-x-6" : "translate-x-1"}`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </Container>
  );
}
