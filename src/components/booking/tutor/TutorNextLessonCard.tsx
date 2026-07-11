import { CalendarDays, Clock3, Laptop, MapPin, UserRound } from "lucide-react";
import { formatDate } from "../../../lib/utils/booking";
import type { Booking } from "../../../features/bookings/types/booking.type";

export default function TutorNextLessonCard({
  booking,
  onOpen,
}: {
  booking: Booking;
  onOpen: () => void;
}) {
  const ModeIcon = booking.service.mode === "ONLINE" ? Laptop : MapPin;

  return (
    <section className="overflow-hidden rounded-2xl bg-slate-900 text-white shadow-xl shadow-slate-300/30">
      <div className="grid gap-5 p-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-300">
            <span className="size-2 rounded-full bg-violet-400" />
            Next lesson
          </div>

          <h2 className="mt-3 text-xl font-bold">{booking.service.name}</h2>

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <UserRound className="size-4 text-violet-300" />
              {booking.student.fullName}
            </span>

            <span className="inline-flex items-center gap-2">
              <CalendarDays className="size-4 text-violet-300" />
              {formatDate(booking.bookingDate, true)}
            </span>

            <span className="inline-flex items-center gap-2">
              <Clock3 className="size-4 text-violet-300" />
              {booking.startTime} - {booking.endTime}
            </span>

            <span className="inline-flex items-center gap-2">
              <ModeIcon className="size-4 text-violet-300" />
              {booking.service.mode}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpen}
          className="rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
        >
          Open lesson
        </button>
      </div>
    </section>
  );
}