"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ContactPreference } from "@/types/booking";

export type WizardDraft = {
  step: number;
  serviceId?: string;
  serviceLabel?: string;
  resourceId?: string; // undefined = nessuna preferenza
  resourceLabel?: string;
  requestedDate?: string;
  requestedTimeSlotId?: string;
  requestedTimeSlotLabel?: string;
  notes?: string;
  customerName?: string;
  phone?: string;
  email?: string;
  contactPreference?: ContactPreference;
};

const emptyDraft: WizardDraft = { step: 1 };

type WizardState = {
  draft: WizardDraft;
  setDraft: (patch: Partial<WizardDraft>) => void;
  setStep: (step: number) => void;
  resetDraft: () => void;
};

export const useWizardStore = create<WizardState>()(
  persist(
    (set) => ({
      draft: emptyDraft,
      setDraft: (patch) => set((state) => ({ draft: { ...state.draft, ...patch } })),
      setStep: (step) => set((state) => ({ draft: { ...state.draft, step } })),
      resetDraft: () => set({ draft: emptyDraft }),
    }),
    { name: "mp-wizard-draft" }
  )
);
