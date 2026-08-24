import clsx from "clsx";

export function OptionCard({ label, description, selected, onClick }: { label: string; description?: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={clsx(
        "w-full rounded-2xl border p-4 text-left transition-colors",
        selected ? "border-rose bg-rose/10 ring-1 ring-rose" : "border-line bg-white/60 hover:border-rose-light"
      )}
    >
      <p className={clsx("font-medium", selected ? "text-rose-dark" : "text-charcoal")}>{label}</p>
      {description && <p className="mt-0.5 text-sm text-charcoal-soft">{description}</p>}
    </button>
  );
}

export function OptionPill({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={clsx(
        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        selected ? "border-rose bg-rose text-cream" : "border-line bg-white/60 text-charcoal hover:border-rose-light"
      )}
    >
      {label}
    </button>
  );
}

export function WizardNav({ onBack, onNext, nextLabel = "Continua", nextDisabled, hideBack }: { onBack?: () => void; onNext: () => void; nextLabel?: string; nextDisabled?: boolean; hideBack?: boolean }) {
  return (
    <div className="mt-8 flex items-center justify-between gap-3">
      {!hideBack ? (
        <button type="button" onClick={onBack} className="rounded-full px-5 py-3 text-sm font-medium text-charcoal-soft hover:bg-cream-soft">
          Indietro
        </button>
      ) : <span />}
      <button
        type="button"
        onClick={onNext}
        disabled={nextDisabled}
        className="rounded-full bg-rose px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-rose-dark disabled:opacity-40 disabled:pointer-events-none"
      >
        {nextLabel}
      </button>
    </div>
  );
}
