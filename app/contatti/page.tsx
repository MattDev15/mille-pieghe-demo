import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Contatti — Mille Pieghe",
  description: "Contatta Mille Pieghe: telefono, WhatsApp e indirizzo a Fidene, Roma.",
};

export default function ContattiPage() {
  const waHref = `https://wa.me/390688190560?text=${encodeURIComponent("Ciao! Vorrei informazioni su un appuntamento da Mille Pieghe.")}`;

  return (
    <Container className="py-12 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Contatti</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-charcoal md:text-5xl">Vieni a trovarci</h1>

      <div className="mt-10 rounded-3xl border border-line bg-white/60 p-7 max-w-lg">
        <p className="flex items-start gap-2 text-sm text-charcoal-soft">
          <MapPin size={16} className="mt-0.5 shrink-0" />
          Via Riparbella 13, 00138 Roma
        </p>
        <p className="mt-1 text-sm text-charcoal-soft">Telefono 06 8819056</p>
        <p className="mt-1 text-sm text-charcoal-soft">Mar–Sab 9:00–19:00 · Lun e Dom chiuso</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href="tel:0688190560" className="inline-flex items-center gap-2 rounded-full bg-rose px-5 py-2.5 text-sm font-medium text-cream hover:bg-rose-dark transition-colors">
            <Phone size={16} /> Chiama
          </a>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-charcoal hover:opacity-90 transition-opacity">
            <MessageCircle size={16} /> WhatsApp
          </a>
        </div>
      </div>
    </Container>
  );
}
