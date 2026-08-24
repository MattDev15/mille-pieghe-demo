import { CheckCircle2, AlertTriangle, XCircle, Ban } from "lucide-react";
import clsx from "clsx";
import { SlotStatus } from "@/types/availability";
import { SLOT_STATUS_LABEL } from "@/lib/availability-logic";

const config: Record<SlotStatus, { icon: React.ReactNode; classes: string }> = {
  available: { icon: <CheckCircle2 size={14} strokeWidth={2.5} />, classes: "bg-rose/10 text-rose-dark border border-rose/30" },
  last: { icon: <AlertTriangle size={14} strokeWidth={2.5} />, classes: "bg-gold/15 text-charcoal border border-gold/40" },
  full: { icon: <XCircle size={14} strokeWidth={2.5} />, classes: "bg-charcoal/5 text-charcoal-soft border border-charcoal/10 line-through" },
  disabled: { icon: <Ban size={14} strokeWidth={2.5} />, classes: "bg-charcoal/5 text-charcoal-soft border border-charcoal/10" },
};

export function StatusBadge({ status, label }: { status: SlotStatus; label?: string }) {
  const c = config[status];
  return (
    <span className={clsx("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", c.classes)}>
      {c.icon}
      {label ?? SLOT_STATUS_LABEL[status]}
    </span>
  );
}
