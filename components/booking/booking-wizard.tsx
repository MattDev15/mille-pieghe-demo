"use client";

import { useState } from "react";
import { useWizardStore } from "@/hooks/use-wizard-store";
import { useBookingStore } from "@/hooks/use-booking-store";
import { useAvailabilityStore } from "@/hooks/use-availability-store";
import { BookingProgress } from "@/components/booking/booking-progress";
import { StepService } from "@/components/booking/steps/step-service";
import { StepOperator } from "@/components/booking/steps/step-operator";
import { StepDate } from "@/components/booking/steps/step-date";
import { StepSlot } from "@/components/booking/steps/step-slot";
import { StepCustomer } from "@/components/booking/steps/step-customer";
import { StepSummary } from "@/components/booking/steps/step-summary";
import { BookingConfirmation } from "@/components/booking/booking-confirmation";
import { BookingRequest } from "@/types/booking";

const TOTAL_STEPS = 6;

export function BookingWizard() {
  const { draft, setStep, resetDraft } = useWizardStore();
  const addBooking = useBookingStore((s) => s.addBooking);
  const incrementBooked = useAvailabilityStore((s) => s.incrementBooked);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const step = draft.step;
  const goTo = (n: number) => setStep(Math.min(Math.max(n, 1), TOTAL_STEPS));
  const next = () => goTo(step + 1);
  const back = () => goTo(step - 1);

  function handleSubmit() {
    setSubmitting(true);
    const booking: BookingRequest = {
      id: `bk_${Date.now()}`,
      customerName: draft.customerName ?? "",
      phone: draft.phone ?? "",
      email: draft.email,
      contactPreference: draft.contactPreference ?? "whatsapp",
      serviceId: draft.serviceId ?? "",
      serviceLabel: draft.serviceLabel,
      resourceId: draft.resourceId,
      resourceLabel: draft.resourceLabel,
      notes: draft.notes,
      requestedDate: draft.requestedDate ?? "",
      requestedTimeSlotId: draft.requestedTimeSlotId ?? "",
      requestedTimeSlotLabel: draft.requestedTimeSlotLabel,
      status: "new",
      createdAt: new Date().toISOString(),
    };

    setTimeout(() => {
      addBooking(booking);
      if (draft.requestedDate && draft.requestedTimeSlotId && draft.resourceId) {
        incrementBooked(draft.requestedDate, draft.resourceId, draft.requestedTimeSlotId);
      }
      setSubmitting(false);
      setSubmitted(true);
      resetDraft();
    }, 600);
  }

  if (submitted) return <BookingConfirmation />;

  return (
    <div>
      <BookingProgress step={step} total={TOTAL_STEPS} />
      {step === 1 && <StepService onNext={next} />}
      {step === 2 && <StepOperator onNext={next} onBack={back} />}
      {step === 3 && <StepDate onNext={next} onBack={back} />}
      {step === 4 && <StepSlot onNext={next} onBack={back} />}
      {step === 5 && <StepCustomer onNext={next} onBack={back} />}
      {step === 6 && <StepSummary onBack={back} onSubmit={handleSubmit} submitting={submitting} />}
    </div>
  );
}
