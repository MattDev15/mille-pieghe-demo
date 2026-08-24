import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Servizi — Mille Pieghe",
  description: "Piega, taglio, colore ed extension da Mille Pieghe a Fidene.",
};

export default function ServiziPage() {
  return (
    <Container className="py-12 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Servizi</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-charcoal md:text-5xl">Cosa offriamo</h1>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {services.map((s) => (
          <div key={s.id} className="rounded-2xl border border-line bg-white/60 p-6">
            <h3 className="font-display text-xl font-semibold text-charcoal">{s.name}</h3>
            <p className="mt-1.5 text-sm text-charcoal-soft">{s.description}</p>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-charcoal-soft">{s.durationLabel}</span>
              <span className="font-semibold text-rose-dark">{s.priceLabel}</span>
            </div>
            <LinkButton href={`/prenota`} size="sm" className="mt-4">Prenota</LinkButton>
          </div>
        ))}
      </div>
    </Container>
  );
}
