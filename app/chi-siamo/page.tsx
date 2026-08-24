import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SalonPlaceholder } from "@/components/ui/salon-placeholder";

export const metadata: Metadata = {
  title: "Chi siamo — Mille Pieghe",
  description: "Il salone Mille Pieghe a Fidene, Roma, dal 1993.",
};

export default function ChiSiamoPage() {
  return (
    <Container className="py-12 md:py-16">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Chi siamo</p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-charcoal md:text-5xl">
            Un salone, una famiglia, dal 1993.
          </h1>
          <p className="mt-5 text-charcoal-soft">
            Mille Pieghe nasce nel 1993 a Fidene. Cresciuti grazie a un
            continuo processo di perfezionamento portato avanti da Mara e dal
            suo staff, accuratamente formato per prendersi cura dei tuoi
            capelli con la stessa attenzione di sempre.
          </p>
        </div>
        <SalonPlaceholder seed="chi-siamo" className="aspect-[4/3] rounded-3xl shadow-sm" />
      </div>
    </Container>
  );
}
