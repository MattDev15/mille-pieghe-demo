export type ContactPreference = "whatsapp" | "phone" | "email";

export type BookingStatus =
  | "new"
  | "to_confirm"
  | "confirmed"
  | "completed"
  | "cancelled";

export const STATUS_LABELS: Record<BookingStatus, string> = {
  new: "Nuova richiesta",
  to_confirm: "Da confermare",
  confirmed: "Confermato",
  completed: "Completato",
  cancelled: "Annullato",
};

export type BookingRequest = {
  id: string;

  customerName: string;
  phone: string;
  email?: string;
  contactPreference: ContactPreference;

  serviceId: string;
  serviceLabel?: string;

  resourceId?: string; // undefined = "nessuna preferenza"
  resourceLabel?: string;

  notes?: string;

  requestedDate: string;
  requestedTimeSlotId: string;
  requestedTimeSlotLabel?: string;

  status: BookingStatus;
  createdAt: string;
};
