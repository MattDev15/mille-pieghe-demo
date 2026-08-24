import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SalonPlaceholder } from "@/components/ui/salon-placeholder";
import { services } from "@/data/services";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <Container className="grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div className="animate-fade-up">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Mille Pieghe · Fidene, Roma · dal 1993
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] text-charcoal sm:text-5xl md:text-6xl">
              Il tuo salone di fiducia, ora anche online.
            </h1>
            <p className="mt-5 max-w-md text-base text-charcoal-soft md:text-lg">
              Piega, taglio, colore ed extension. Prenota il tuo appuntamento
              in un minuto, senza aspettare al telefono.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/prenota" size="lg">Prenota ora</LinkButton>
              <LinkButton href="/servizi" variant="outline" size="lg">Scopri i servizi</LinkButton>
            </div>
          </div>
          <div className="relative order-first md:order-last">
            <div className="grid grid-cols-2 gap-4">
              <SalonPlaceholder seed="hero-1" className="col-span-2 aspect-[4/3] rounded-3xl shadow-sm" />
              <SalonPlaceholder seed="hero-2" className="aspect-square rounded-2xl shadow-sm" />
              <SalonPlaceholder seed="hero-3" className="aspect-square rounded-2xl shadow-sm" />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <h2 className="font-display text-3xl font-semibold text-charcoal md:text-4xl">I nostri servizi</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.id} className="rounded-2xl border border-line bg-white/60 p-5">
                <h3 className="font-display text-xl font-semibold text-charcoal">{s.name}</h3>
                <p className="mt-1.5 text-sm text-charcoal-soft">{s.description}</p>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-charcoal-soft">{s.durationLabel}</span>
                  <span className="font-semibold text-rose-dark">{s.priceLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-cream-soft py-16 md:py-20">
        <Container className="grid gap-8 md:grid-cols-3">
          <div>
            <span className="font-display text-4xl font-semibold text-rose-light">1</span>
            <h3 className="mt-2 font-semibold text-charcoal">Scegli il servizio</h3>
            <p className="mt-1 text-sm text-charcoal-soft">Piega, taglio, colore o extension.</p>
          </div>
          <div>
            <span className="font-display text-4xl font-semibold text-rose-light">2</span>
            <h3 className="mt-2 font-semibold text-charcoal">Scegli quando</h3>
            <p className="mt-1 text-sm text-charcoal-soft">Data, orario e — se vuoi — l&apos;operatrice.</p>
          </div>
          <div>
            <span className="font-display text-4xl font-semibold text-rose-light">3</span>
            <h3 className="mt-2 font-semibold text-charcoal">Conferma</h3>
            <p className="mt-1 text-sm text-charcoal-soft">Ricevi conferma senza dover chiamare.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
