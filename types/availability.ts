export type TimeSlot = {
  id: string;
  start: string;
  end: string;
  enabled: boolean;
  capacity: number;
  booked: number;
};

export type ResourceAvailability = {
  resourceId: string;
  enabled: boolean;
  slots: TimeSlot[];
};

export type AvailabilityDay = {
  date: string; // ISO yyyy-mm-dd
  resources: ResourceAvailability[];
};

export type SlotStatus = "available" | "last" | "full" | "disabled";
