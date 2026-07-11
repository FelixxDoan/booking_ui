import type { Booking, BookingStatus, LessonMode } from "../../features/bookings/types/booking.type";

export function formatDate(value: string, includeWeekday = false) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: includeWeekday ? "long" : undefined,
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function formatMonth(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function formatDay(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function formatCurrency(value: number) {
  return `${Number(value).toLocaleString("vi-VN")}đ`;
}

export function formatLabel(value: string) {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function isUpcoming(status: BookingStatus) {
  return ["PENDING", "CONFIRMED"].includes(status);
}

export function getStatusDescription(status: BookingStatus) {
  const descriptions: Record<BookingStatus, string> = {
    PENDING: "Your booking is waiting for tutor assignment or confirmation.",
    CONFIRMED: "Your lesson and tutor have been confirmed.",
    COMPLETED: "This lesson has been completed.",
    CANCELLED: "This booking was cancelled.",
    IN_PROGRESS: "This lesson is currently in progress.",
    NO_SHOW: "This booking was a no-show.",
  };

  return descriptions[status];
}

export function toDateInputValue(value: string) {
  return value.slice(0, 10);
}

export function addDays(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}


export function getTodayValue() {
  return addDays(0);
}

export function getDateTimeValue(booking: Booking) {
  const value = new Date(
    `${booking.bookingDate}T${booking.startTime}`,
  ).getTime();

  return Number.isNaN(value) ? 0 : value;
}

export function normalize(value?: string) {
  return value?.toLowerCase() ?? "";
}

export function isTodayBooking(booking: Booking) {
  return booking.bookingDate === getTodayValue();
}

export function isUpcomingBooking(booking: Booking) {
  return ["PENDING", "CONFIRMED"].includes(booking.status);
}

export function isActiveBooking(booking: Booking) {
  return booking.status === "IN_PROGRESS";
}

export function isHistoryBooking(booking: Booking) {
  return ["COMPLETED", "CANCELLED", "NO_SHOW"].includes(booking.status);
}
