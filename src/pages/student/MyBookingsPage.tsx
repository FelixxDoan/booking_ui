import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  CalendarPlus,
  Clock3,
  Laptop,
  MapPin,
} from "lucide-react";

import AppBackground from "../../layouts/AppBackground";
import { useGetBooking } from "../../features/bookings/hooks/useGetBookings";

import type {
  Booking,
  BookingTab,
} from "../../features/bookings/types/booking.type";

import { formatDate, formatLabel, isUpcoming } from "../../lib/utils/booking";

import { TABS } from "../../features/bookings/types/booking.type";

import BookingRow from "../../components/booking/BookingRow";
import BookingDetailDrawer from "../../components/booking/BookingDetailDrawer";
import EmptyBookings from "../../components/booking/EmptyBookings";
import LoadingBookings from "../../components/booking/LoadingBooking";
import ErrorBookings from "../../components/booking/ErrorBooking";  

export default function MyBookingsPage() {
  const { data: bookings = [], isLoading, isError } = useGetBooking();
  const [activeTab, setActiveTab] = useState<BookingTab>("UPCOMING");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const bookingCounts = useMemo(
    () => ({
      UPCOMING: bookings.filter((booking) => isUpcoming(booking.status)).length,
      COMPLETED: bookings.filter((booking) => booking.status === "COMPLETED")
        .length,
      CANCELLED: bookings.filter((booking) => booking.status === "CANCELLED")
        .length,
    }),
    [bookings],
  );

  const visibleBookings = useMemo(() => {
    return bookings.filter((booking) => {
      if (activeTab === "UPCOMING") return isUpcoming(booking.status);
      if (activeTab === "COMPLETED") return booking.status === "COMPLETED";

      return booking.status === "CANCELLED";
    });
  }, [activeTab, bookings]);

  const nextBooking = bookings.find((booking) => isUpcoming(booking.status));

  return (
    <AppBackground>
      <main className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
        <header className="flex flex-col gap-5 rounded-2xl border border-white/70 bg-white/75 p-6 shadow-lg shadow-slate-200/40 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Student Dashboard
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              My Bookings
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Keep track of your upcoming and previous tutoring lessons.
            </p>
          </div>

          <Link
            to="/student"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
          >
            <CalendarPlus className="size-4" />
            Book a lesson
          </Link>
        </header>

        {isLoading && <LoadingBookings />}

        {isError && !isLoading && <ErrorBookings />}

        {!isLoading && !isError && (
          <>
            {nextBooking && (
              <section className="overflow-hidden rounded-2xl bg-slate-900 text-white shadow-xl shadow-slate-300/30">
                <div className="grid gap-5 p-6 md:grid-cols-[1fr_auto] md:items-center">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-300">
                      <span className="size-2 rounded-full bg-violet-400" />
                      Next lesson
                    </div>

                    <h2 className="mt-3 text-xl font-bold">
                      {nextBooking.service.name}
                    </h2>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays className="size-4 text-violet-300" />
                        {formatDate(nextBooking.bookingDate, true)}
                      </span>

                      <span className="inline-flex items-center gap-2">
                        <Clock3 className="size-4 text-violet-300" />
                        {nextBooking.startTime} – {nextBooking.endTime}
                      </span>

                      <span className="inline-flex items-center gap-2">
                        {nextBooking.service.mode === "ONLINE" ? (
                          <Laptop className="size-4 text-violet-300" />
                        ) : (
                          <MapPin className="size-4 text-violet-300" />
                        )}
                        {formatLabel(nextBooking.service.mode)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedBooking(nextBooking)}
                    className="rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
                  >
                    View details
                  </button>
                </div>
              </section>
            )}

            <section className="overflow-hidden rounded-2xl border border-white/70 bg-white/75 shadow-lg shadow-slate-200/40 backdrop-blur-xl">
              <div className="border-b border-slate-200 px-4 pt-2 sm:px-6">
                <div className="flex gap-1 overflow-x-auto">
                  {TABS.map((tab) => {
                    const isActive = activeTab === tab.value;

                    return (
                      <button
                        key={tab.value}
                        type="button"
                        onClick={() => setActiveTab(tab.value)}
                        className={`relative flex shrink-0 items-center gap-2 px-4 py-4 text-sm font-semibold transition ${
                          isActive
                            ? "text-violet-700"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        {tab.label}

                        <span
                          className={`rounded-full px-2 py-0.5 text-xs ${
                            isActive
                              ? "bg-violet-100 text-violet-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {bookingCounts[tab.value]}
                        </span>

                        {isActive && (
                          <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-violet-600" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {visibleBookings.length === 0 ? (
                <EmptyBookings tab={activeTab} />
              ) : (
                <div className="divide-y divide-slate-100">
                  {visibleBookings.map((booking) => (
                    <BookingRow
                      key={booking.id}
                      booking={booking}
                      onOpen={() => setSelectedBooking(booking)}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {selectedBooking && (
        <BookingDetailDrawer
          bookingId={selectedBooking.id}
          onClose={() => setSelectedBooking(null)}
        />
      )}
    </AppBackground>
  );
}
