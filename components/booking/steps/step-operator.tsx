"use client";

import { useWizardStore } from "@/hooks/use-wizard-store";
import { OptionCard, WizardNav } from "@/components/booking/wizard-controls";
import { staff } from "@/data/staff";

export function StepOperator({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { draft, setDraft } = useWizardStore();

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-charcoal md:text-3xl">Con chi preferisci?</h2>
      <p className="mt-1.5 text-sm text-charcoal-soft">Facoltativo — puoi lasciare decidere al salone.</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <OptionCard
          label="Nessuna preferenza"
          description="Ti proponiamo il primo slot libero disponibile"
          selected={!draft.resourceId}
          onClick={() => setDraft({ resourceId: undefined, resourceLabel: undefined })}
        />
        {staff.map((s) => (
          <OptionCard
            key={s.id}
            label={s.name}
            description={s.role}
            selected={draft.resourceId === s.id}
            onClick={() => setDraft({ resourceId: s.id, resourceLabel: s.name })}
          />
        ))}
      </div>

      <WizardNav onNext={onNext} onBack={onBack} />
    </div>
  );
}
