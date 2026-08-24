"use client";

import Link from "next/link";
import { Phone, MessageCircle, Scissors } from "lucide-react";

export default function MobileBottomBar() {
  const waHref = `https://wa.me/390688190560?text=${encodeURIComponent("Ciao! Vorrei prenotare un appuntamento da Mille Pieghe.")}`;

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Azioni rapide"
    >
      <div className="grid grid-cols-3 items-stretch gap-2 px-3 py-2.5">
        <a href="tel:0688190560" className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-charcoal-soft">
          <Phone size={20} />
          <span className="text-[11px] font-medium">Chiama</span>
        </a>
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-charcoal-soft">
          <MessageCircle size={20} />
          <span className="text-[11px] font-medium">WhatsApp</span>
        </a>
        <Link href="/prenota" className="flex flex-col items-center justify-center gap-1 rounded-xl bg-rose py-1.5 text-cream shadow-sm">
          <Scissors size={20} />
          <span className="text-[11px] font-semibold">Prenota</span>
        </Link>
      </div>
    </nav>
  );
}
