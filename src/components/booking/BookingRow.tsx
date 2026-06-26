import { ChevronRight } from "lucide-react";

import type { Booking } from "../../features/bookings/types/booking.type";
import { formatMonth, formatDay } from "../../lib/utils/booking";
import StatusBadge from "./StatusBage";

export default function BookingRow({
  booking,
  onOpen,
}: {
  booking: Booking;
  onOpen: () => void;
}) {
  return (
    <article className="group p-4 transition hover:bg-violet-50/50 sm:p-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-center">
        <div className="flex shrink-0 items-center gap-3 md:w-48">
          <div className="flex flex-1 size-14 flex-col items-center justify-center rounded-xl bg-violet-100 text-violet-700">
            <span className="text-[10px] font-bold uppercase tracking-wide">
              {formatMonth(booking.bookingDate)}
            </span>
            <span className="text-xl font-bold leading-none">
              {formatDay(booking.bookingDate)}
            </span>
          </div>

          <div className="">
            <p className="font-semibold text-slate-800">
              {booking.startTime} – {booking.endTime}
            </p>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-semibold text-slate-900">
              {booking.service.name}
            </h2>

            <StatusBadge status={booking.status} />
          </div>

        </div>

        <button
          type="button"
          onClick={onOpen}
          className="inline-flex items-center justify-center gap-1 self-stretch rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 md:self-center"
        >
          View details
          <ChevronRight className="size-4" />
        </button>
      </div>
    </article>
  );
}