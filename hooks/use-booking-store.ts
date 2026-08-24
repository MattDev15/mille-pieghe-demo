"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { BookingRequest, BookingStatus } from "@/types/booking";

type BookingState = {
  bookings: BookingRequest[];
  addBooking: (booking: BookingRequest) => void;
  updateStatus: (id: string, status: BookingStatus) => void;
};

export const useBookingStore = create<BookingState>()(
  persist(
    (set) => ({
      bookings: [],
      addBooking: (booking) => set((state) => ({ bookings: [booking, ...state.bookings] })),
      updateStatus: (id, status) =>
        set((state) => ({
          bookings: state.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
        })),
    }),
    { name: "mp-booking-store" }
  )
);
