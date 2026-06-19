export type Weekday =
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY"
  | "SATURDAY"
  | "SUNDAY";

  export const WEEKDAY_LABELS: Record<Weekday, string> = {
  MONDAY: "Monday",
  TUESDAY: "Tuesday",
  WEDNESDAY: "Wednesday",
  THURSDAY: "Thursday",
  FRIDAY: "Friday",
  SATURDAY: "Saturday",
  SUNDAY: "Sunday",
};

export type WorkingHours = {
    id: string,
    weekday: Weekday,
    startTime: string,
    endTime: string,
    timezone:string,
    isActive: boolean,
    createdAt: string,
    updatedAt: string
}

export type BlockedSlots = {
  id: string;
  tutorId?: string | number | null;
  date: string;
  startTime?: string | null;
  endTime?: string | null;
  reason?: string | null;
  createdBy: number | string;
  createdAt: string;
  updatedAt: string;
};

export type TutorBySubject = {
  user: {
    id: string;
    fullName: string;
  };
};

export type QueryAvailableSlot = { 
  date: string;
  serviceId: string | number;
  tutorId?: string | number;
}

export type AvailableSlot = {
  date: string;
  startTime: string;
  endTime: string;
}