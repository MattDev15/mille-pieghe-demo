"use client";

import { useWizardStore } from "@/hooks/use-wizard-store";
import { OptionCard, WizardNav } from "@/components/booking/wizard-controls";
import { services } from "@/data/services";

export function StepService({ onNext }: { onNext: () => void }) {
  const { draft, setDraft } = useWizardStore();

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-charcoal md:text-3xl">Cosa desideri prenotare?</h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {services.map((s) => (
          <OptionCard
            key={s.id}
            label={`${s.name} — ${s.priceLabel}`}
            description={`${s.description} (${s.durationLabel})`}
            selected={draft.serviceId === s.id}
            onClick={() => setDraft({ serviceId: s.id, serviceLabel: s.name })}
          />
        ))}
      </div>
      <WizardNav onNext={onNext} nextDisabled={!draft.serviceId} hideBack />
    </div>
  );
}
