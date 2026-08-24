"use client";

import { useWizardStore } from "@/hooks/use-wizard-store";

function Row({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex justify-between gap-4 border-b border-line/70 py-2.5 text-sm last:border-none">
      <span className="text-charcoal-soft">{label}</span>
      <span className="text-right font-medium text-charcoal">{value}</span>
    </div>
  );
}

export function StepSummary({ onBack, onSubmit, submitting }: { onBack: () => void; onSubmit: () => void; submitting: boolean }) {
  const { draft } = useWizardStore();

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-charcoal md:text-3xl">Riepilogo</h2>
      <p className="mt-1.5 text-sm text-charcoal-soft">Controlla i dettagli prima di inviare la richiesta.</p>

      <div className="mt-6 rounded-2xl border border-line bg-white/60 p-5">
        <Row label="Servizio" value={draft.serviceLabel} />
        <Row label="Operatore" value={draft.resourceLabel ?? "Nessuna preferenza"} />
        <Row label="Data" value={draft.requestedDate} />
        <Row label="Orario" value={draft.requestedTimeSlotLabel} />
        <Row label="Note" value={draft.notes} />
        <Row label="Cliente" value={draft.customerName} />
        <Row label="Telefono" value={draft.phone} />
        <Row label="Email" value={draft.email} />
        <Row
          label="Contatto preferito"
          value={draft.contactPreference === "whatsapp" ? "WhatsApp" : draft.contactPreference === "phone" ? "Telefono" : draft.contactPreference === "email" ? "Email" : undefined}
        />
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="rounded-full px-5 py-3 text-sm font-medium text-charcoal-soft hover:bg-cream-soft">Indietro</button>
        <button
          type="button"
          onClick={onSubmit}
          disabled={submitting}
          className="rounded-full bg-rose px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-rose-dark disabled:opacity-50"
        >
          {submitting ? "Invio in corso..." : "Invia richiesta"}
        </button>
      </div>
    </div>
  );
}
