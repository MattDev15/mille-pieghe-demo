"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const navLinks = [
  { href: "/servizi", label: "Servizi" },
  { href: "/chi-siamo", label: "Chi siamo" },
  { href: "/contatti", label: "Contatti" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="font-display text-xl font-semibold tracking-wide text-rose-dark md:text-2xl">
          Mille Pieghe
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-charcoal-soft transition-colors hover:text-rose-dark">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <LinkButton href="/prenota" size="sm">Prenota</LinkButton>
        </div>

        <button className="lg:hidden rounded-full p-2 text-charcoal hover:bg-cream-soft" onClick={() => setOpen((o) => !o)} aria-label={open ? "Chiudi il menu" : "Apri il menu"} aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {open && (
        <div className="lg:hidden border-t border-line bg-cream">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-cream-soft">
                {link.label}
              </Link>
            ))}
            <LinkButton href="/prenota" className="mt-2" onClick={() => setOpen(false)}>Prenota</LinkButton>
          </Container>
        </div>
      )}
    </header>
  );
}
