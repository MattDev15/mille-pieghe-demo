import { LinkButton } from "@/components/ui/button";

export function BookingConfirmation() {
  return (
    <div className="py-8 text-center">
      <h2 className="font-display text-3xl font-semibold text-charcoal md:text-4xl">Richiesta inviata ✂️</h2>
      <p className="mx-auto mt-4 max-w-md text-charcoal-soft">
        Il salone confermerà il tuo appuntamento a breve.
      </p>
      <p className="mx-auto mt-2 max-w-md text-sm font-medium text-rose-dark">
        L&apos;appuntamento sarà definitivo dopo la conferma.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <LinkButton href="/">Torna alla Home</LinkButton>
        <LinkButton href="/servizi" variant="outline">Vedi altri servizi</LinkButton>
      </div>
    </div>
  );
}
