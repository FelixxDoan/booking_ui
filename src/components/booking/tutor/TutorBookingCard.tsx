import { CalendarDays, ChevronRight, Clock3, Laptop, MapPin, UserRound } from "lucide-react";
import TutorStatusBadge from "./TutorStatusBadge";
import { formatDate } from "../../../lib/utils/booking";
import type { Booking } from "../../../features/bookings/types/booking.type";

export default function TutorBookingCard({
  booking,
  onOpen,
}: {
  booking: Booking;
  onOpen: () => void;
}) {
  const ModeIcon = booking.service.mode === "ONLINE" ? Laptop : MapPin;

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group w-full text-left transition hover:bg-violet-50/60"
    >
      <div className="grid gap-4 px-5 py-4 md:grid-cols-[1.15fr_1fr_1fr_auto] md:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <TutorStatusBadge status={booking.status} />
          </div>

          <h3 className="mt-2 font-semibold text-slate-900">
            {booking.service.name}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            {booking.service.subject} · {booking.service.level} ·{" "}
            {booking.service.durationMinutes} min
          </p>
        </div>

        <div>
          <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-800">
            <CalendarDays className="size-4 text-violet-500" />
            {formatDate(booking.bookingDate)}
          </p>

          <p className="mt-1 inline-flex items-center gap-2 text-xs text-slate-500">
            <Clock3 className="size-3.5" />
            {booking.startTime} – {booking.endTime}
          </p>
        </div>

        <div>
          <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-800">
            <UserRound className="size-4 text-violet-500" />
            {booking.student.fullName}
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 md:justify-end">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
            <ModeIcon className="size-3.5" />
            {booking.service.mode}
          </span>

          <span className="inline-flex size-8 items-center justify-center rounded-lg text-slate-400 transition group-hover:bg-violet-100 group-hover:text-violet-700">
            <ChevronRight className="size-4" />
          </span>
        </div>
      </div>
    </button>
  );
}