export type BookingBody = {
  serviceId: string,
  tutorId: number,
  bookingDate: string,
  startTime: string,
  endTime: string,
  studentNote?: string,
}

export type BookingStatusUpdateBody = {
  status: BookingStatus,
  note?: string,
}

export type ISODateString = string;

export type BookingStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'CANCELLED'
  | 'COMPLETED'
  | 'IN_PROGRESS'
  | 'NO_SHOW';

export type BookingSource =
  | 'STUDENT'
  | 'TUTOR'
  | 'ADMIN';

export type BookingUserUI = {
  id: number;
  fullName: string;
  email?: string;
  bio?: string;
};

export type BookingServiceUI = {
  name: string;
  price: number;
  durationMinutes: number;
  mode: string,
  level: string,
  subject: string,
  code: string,
};

export type BookingStatusHistoryUI = {
  id: string;
  bookingId: string;
  fromStatus: BookingStatus | null;
  toStatus: BookingStatus;
  reason?: string | null;
  changedBy: BookingUserUI
  createdAt: ISODateString;
};

export type Booking = {
  id: string;
  code: string;

  studentId: number;
  tutorId: number;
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

  student: BookingUserUI ;
  tutor?: BookingUserUI | null;
  service: BookingServiceUI;
  statusHistory: BookingStatusHistoryUI[];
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
  IN_PROGRESS: {
    label: "In progress",
    badge: "bg-violet-100 text-violet-700",
    dot: "bg-violet-500",
  },
  NO_SHOW: {
    label: "No show",
    badge: "bg-slate-100 text-slate-700",
    dot: "bg-slate-500",
  }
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

export const STATUS_OPTIONS: Array<{ value: "ALL" | BookingStatus; label: string }> = [
  { value: "ALL", label: "All statuses" },
  { value: "PENDING", label: "Pending" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
];

export type Meta = {
  page: number,
  pageSize: number,
  totalPage: number,
  totalRecords: number,
}
  
export type LessonMode = "ONLINE" | "OFFLINE";

export type TutorBookingTab = "TODAY" | "UPCOMING" | "ACTIVE" | "DONE";

export const TUTOR_BOOKING_TABS: { value: TutorBookingTab; label: string }[] = [
  { value: "TODAY", label: "Today" },
  { value: "UPCOMING", label: "Upcoming" },
  { value: "ACTIVE", label: "In progress" },
  { value: "DONE", label: "History" },
];
