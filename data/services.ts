export type Service = {
  id: string;
  name: string;
  description: string;
  durationLabel: string;
  priceLabel: string;
};

// Servizi allineati a quelli mostrati dal salone su Fresha (Piega, Colore,
// Extension, Taglio donna). Prezzi indicativi — demo, non listino reale.
export const services: Service[] = [
  {
    id: "piega",
    name: "Piega",
    description: "Shampoo e piega professionale.",
    durationLabel: "~30 min",
    priceLabel: "da 18 €",
  },
  {
    id: "taglio-donna",
    name: "Taglio donna",
    description: "Taglio personalizzato su consulenza.",
    durationLabel: "~45 min",
    priceLabel: "da 25 €",
  },
  {
    id: "colore",
    name: "Colore",
    description: "Colorazione completa o ritocco radici.",
    durationLabel: "~90 min",
    priceLabel: "da 45 €",
  },
  {
    id: "extension",
    name: "Extension",
    description: "Applicazione o manutenzione extension.",
    durationLabel: "~120 min",
    priceLabel: "Prezzo su richiesta",
  },
];
