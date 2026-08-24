/**
 * Una "Risorsa" è ciò per cui si prenota uno slot: può essere una sede
 * (fioraio) oppure un operatore/professionista (parrucchiere, barbiere,
 * toelettatura). Questo permette al motore di prenotazione di essere
 * riutilizzato tra verticali diversi senza riscrivere la logica di
 * disponibilità — cambia solo il significato di "risorsa".
 */
export type Resource = {
  id: string;
  name: string;
  role?: string;
  enabled: boolean;
};
