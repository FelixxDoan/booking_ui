export type BookingBody = {
  serviceId: string,
  tutorId: number,
  bookingDate: string,
  startTime: string,
  endTime: string,
  studentNote: string,
}

export type ISODateString = string;

export type BookingStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'CANCELLED'
  | 'COMPLETED';

export type BookingSource =
  | 'STUDENT'
  | 'TUTOR'
  | 'ADMIN';

export type BookingUserUI = {
  id: number;
  fullName: string;
  email?: string;

};

export type BookingServiceUI = {
  name: string;
  price: number;
  durationMinutes?: number | null;
  mode: string,
  level: string,
  subject: string,
  code: string
};

export type BookingStatusHistoryUI = {
  id: string;
  bookingId: string;
  oldStatus?: BookingStatus | null;
  newStatus: BookingStatus;
  reason?: string | null;
  createdAt: ISODateString;
};

export type Booking = {
  id: string;
  code: string;

  studentId: number;
  tutorId: number | null;
  serviceId: string;

  bookingDate: ISODateString;
  startTime: string;
  endTime: string;

  status: BookingStatus;
  source: BookingSource;

  studentNote: string | null;
  internalNote: string | null;
  cancelReason: string | null;
  cancelledAt: ISODateString | null;

  createdAt: ISODateString;
  updatedAt: ISODateString;

  student?: BookingUserUI;
  tutor?: BookingUserUI | null;
  service: BookingServiceUI;
  statusHistory?: BookingStatusHistoryUI[];
};

export type BookingTab = "UPCOMING" | "COMPLETED" | "CANCELLED";


export const STATUS_META: Record<
  BookingStatus,
  { label: string; badge: string; dot: string }
> = {
  PENDING: {
    label: "Pending",
    badge: "bg-amber-100 text-amber-700",
    dot: "bg-amber-500",
  },
  CONFIRMED: {
    label: "Confirmed",
    badge: "bg-sky-100 text-sky-700",
    dot: "bg-sky-500",
  },
  COMPLETED: {
    label: "Completed",
    badge: "bg-emerald-100 text-emerald-700",
    dot: "bg-emerald-500",
  },
  CANCELLED: {
    label: "Cancelled",
    badge: "bg-rose-100 text-rose-700",
    dot: "bg-rose-500",
  },
};

export const TABS: Array<{ value: BookingTab; label: string }> = [
  { value: "UPCOMING", label: "Upcoming" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
];

export type RescheduleInput = {
  newBookingDate: string,
  newStartTime: string,
  newEndTime: string
}