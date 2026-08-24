export function BookingProgress({ step, total }: { step: number; total: number }) {
  const pct = Math.round((step / total) * 100);
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between text-xs font-medium text-charcoal-soft">
        <span>Passo {step} di {total}</span>
        <span>{pct}%</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-cream-soft">
        <div className="h-full rounded-full bg-rose transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
