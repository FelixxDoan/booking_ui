import { Link } from "react-router-dom";
import {
  TABS,
  type BookingTab,
} from "../../features/bookings/types/booking.type";
import { CalendarDays, CalendarPlus } from "lucide-react";

export default function EmptyBookings({ tab }: { tab: BookingTab }) {
  return (
    <div className="px-6 py-16 text-center">
      <CalendarDays className="mx-auto size-10 text-slate-300" />

      <p className="mt-4 font-semibold text-slate-800">
        No {TABS.find((item) => item.value === tab)?.label.toLowerCase()}{" "}
        bookings
      </p>

      <p className="mt-1 text-sm text-slate-500">
        Your bookings in this category will appear here.
      </p>

      {tab === "UPCOMING" && (
        <Link
          to="/bookings/new"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
        >
          <CalendarPlus className="size-4" />
          Book a lesson
        </Link>
      )}
    </div>
  );
}
