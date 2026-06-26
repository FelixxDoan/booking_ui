import type { BookingStatus } from "../../features/bookings/types/booking.type";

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
  };

  return descriptions[status];
}
