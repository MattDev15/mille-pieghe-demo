"use client";

import { useWizardStore } from "@/hooks/use-wizard-store";
import { OptionPill, WizardNav } from "@/components/booking/wizard-controls";
import { ContactPreference } from "@/types/booking";

const contactOptions: { id: ContactPreference; label: string }[] = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "phone", label: "Telefono" },
  { id: "email", label: "Email" },
];

export function StepCustomer({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { draft, setDraft } = useWizardStore();
  const canProceed = !!draft.customerName?.trim() && !!draft.phone?.trim() && !!draft.contactPreference;

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-charcoal md:text-3xl">I tuoi dati</h2>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="customerName" className="text-sm font-medium text-charcoal">Nome</label>
          <input
            id="customerName"
            value={draft.customerName ?? ""}
            onChange={(e) => setDraft({ customerName: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-line bg-white/70 px-4 py-2.5 outline-none focus:border-rose"
          />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-medium text-charcoal">Telefono</label>
          <input
            id="phone"
            type="tel"
            value={draft.phone ?? ""}
            onChange={(e) => setDraft({ phone: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-line bg-white/70 px-4 py-2.5 outline-none focus:border-rose"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="email" className="text-sm font-medium text-charcoal">Email <span className="font-normal text-charcoal-soft">(opzionale)</span></label>
        <input
          id="email"
          type="email"
          value={draft.email ?? ""}
          onChange={(e) => setDraft({ email: e.target.value })}
          className="mt-1.5 w-full rounded-xl border border-line bg-white/70 px-4 py-2.5 outline-none focus:border-rose"
        />
      </div>

      <div className="mt-5">
        <p className="text-sm font-medium text-charcoal">Metodo preferito di contatto</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {contactOptions.map((opt) => (
            <OptionPill key={opt.id} label={opt.label} selected={draft.contactPreference === opt.id} onClick={() => setDraft({ contactPreference: opt.id })} />
          ))}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="notes" className="text-sm font-medium text-charcoal">Note <span className="font-normal text-charcoal-soft">(opzionale)</span></label>
        <textarea
          id="notes"
          value={draft.notes ?? ""}
          onChange={(e) => setDraft({ notes: e.target.value })}
          rows={2}
          className="mt-1.5 w-full rounded-xl border border-line bg-white/70 px-4 py-2.5 outline-none focus:border-rose"
          placeholder="Es. prima volta, allergie al colore, ecc."
        />
      </div>

      <label className="mt-5 flex items-start gap-2.5 text-sm text-charcoal-soft">
        <input type="checkbox" required className="mt-0.5" />
        Ho letto l&apos;informativa privacy (demo).
      </label>

      <WizardNav onNext={onNext} onBack={onBack} nextDisabled={!canProceed} nextLabel="Vai al riepilogo" />
    </div>
  );
}
