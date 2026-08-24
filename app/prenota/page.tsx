import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { BookingWizard } from "@/components/booking/booking-wizard";

export const metadata: Metadata = {
  title: "Prenota — Mille Pieghe",
  description: "Prenota il tuo appuntamento da Mille Pieghe in pochi passaggi.",
};

export default function PrenotaPage() {
  return (
    <Container className="max-w-2xl py-10 md:py-16">
      <BookingWizard />
    </Container>
  );
}
