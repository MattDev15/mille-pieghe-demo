import { Container } from "@/components/ui/container";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-cream-soft">
      <Container className="grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold text-rose-dark">Mille Pieghe</p>
          <p className="mt-2 text-sm text-charcoal-soft">Parrucchiere a Fidene dal 1993</p>
        </div>
        <div className="text-sm text-charcoal-soft">
          <p className="font-semibold text-charcoal">Dove siamo</p>
          <p className="mt-1">Via Riparbella 13, 00138 Roma</p>
          <p className="mt-1">Telefono 06 8819056</p>
          <p className="mt-1">Mar–Sab 9:00–19:00 · Lun e Dom chiuso</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-charcoal">Link utili</p>
          <ul className="mt-2 space-y-1.5 text-charcoal-soft">
            <li><a href="/servizi" className="hover:text-rose-dark">Servizi</a></li>
            <li><a href="/prenota" className="hover:text-rose-dark">Prenota</a></li>
            <li><a href="/contatti" className="hover:text-rose-dark">Contatti</a></li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-line">
        <Container className="py-5 text-xs text-charcoal-soft">
          © {new Date().getFullYear()} Mille Pieghe. Demo dimostrativa.
        </Container>
      </div>
    </footer>
  );
}
