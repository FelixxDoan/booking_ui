// src/pages/tutor/TutorBookingsPage.tsx

import { useMemo, useState } from "react";
import {
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  PlayCircle,
  Search,
} from "lucide-react";

import AppBackground from "../../layouts/AppBackground";

import { useGetTutorBookings } from "../../features/bookings/hooks/useGetTutorBookings";
import {
  TUTOR_BOOKING_TABS,
  type Booking,
  type TutorBookingTab,
} from "../../features/bookings/types/booking.type";
import {
  getDateTimeValue,
  isActiveBooking,
  isHistoryBooking,
  isTodayBooking,
  isUpcomingBooking,
  normalize,
} from "../../lib/utils/booking";
import TutorStatCard from "../../components/booking/tutor/TutorStatCard";
import TutorNextLessonCard from "../../components/booking/tutor/TutorNextLessonCard";
import TutorBookingCard from "../../components/booking/tutor/TutorBookingCard";
import TutorLessonDrawer from "../../components/booking/tutor/TutorLessonDrawer";

export default function TutorBookingsPage() {
  const { data: bookings = [] , refetch} = useGetTutorBookings();

  const [activeTab, setActiveTab] = useState<TutorBookingTab>("TODAY");
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const sortedBookings = useMemo(() => {
    return [...bookings].sort(
      (a, b) => getDateTimeValue(a) - getDateTimeValue(b),
    );
  }, [bookings]);

  const counts = useMemo(
    () => ({
      TODAY: bookings.filter(
        (booking) =>
          isTodayBooking(booking) &&
          (isUpcomingBooking(booking) || isActiveBooking(booking)),
      ).length,
      UPCOMING: bookings.filter(isUpcomingBooking).length,
      ACTIVE: bookings.filter(isActiveBooking).length,
      DONE: bookings.filter(isHistoryBooking).length,
    }),
    [bookings],
  );

  const nextLesson = useMemo(() => {
    return sortedBookings.find(
      (booking) =>
        isUpcomingBooking(booking) || booking.status === "IN_PROGRESS",
    );
  }, [sortedBookings]);

  const visibleBookings = useMemo(() => {
    const q = normalize(search.trim());

    return sortedBookings.filter((booking) => {
      const matchesTab =
        activeTab === "TODAY"
          ? isTodayBooking(booking) &&
            (isUpcomingBooking(booking) || isActiveBooking(booking))
          : activeTab === "UPCOMING"
            ? isUpcomingBooking(booking)
            : activeTab === "ACTIVE"
              ? isActiveBooking(booking)
              : isHistoryBooking(booking);

      const matchesDate = !dateFilter || booking.bookingDate === dateFilter;

      const matchesSearch =
        !q ||
        normalize(booking.student.fullName).includes(q) ||
        normalize(booking.service.name).includes(q) ||
        normalize(booking.service.subject).includes(q);

      return matchesTab && matchesDate && matchesSearch;
    });
  }, [activeTab, dateFilter, search, sortedBookings]);

  const clearFilters = () => {
    setSearch("");
    setDateFilter("");
  };

  return (
    <AppBackground>
      <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
        <header className="rounded-2xl border border-white/70 bg-white/75 p-6 shadow-lg shadow-slate-200/40 backdrop-blur-xl">
          <p className="text-sm font-medium text-slate-500">Tutor Dashboard</p>

          <div className="mt-1 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                My Teaching Schedule
              </h1>

              <p className="mt-2 max-w-2xl text-sm text-slate-500">
                View only lessons assigned to you, with the student and class
                information needed for teaching.
              </p>
            </div>

            <div className="rounded-xl bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700">
              {counts.TODAY} lesson{counts.TODAY === 1 ? "" : "s"} today
            </div>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <TutorStatCard
            label="Today"
            value={counts.TODAY}
            icon={CalendarDays}
          />
          <TutorStatCard
            label="Upcoming"
            value={counts.UPCOMING}
            icon={CalendarCheck}
          />
          <TutorStatCard
            label="In progress"
            value={counts.ACTIVE}
            icon={PlayCircle}
          />
          <TutorStatCard
            label="History"
            value={counts.DONE}
            icon={CheckCircle2}
          />
        </section>

        {nextLesson && (
          <TutorNextLessonCard
            booking={nextLesson}
            onOpen={() => setSelectedBooking(nextLesson)}
          />
        )}

        <section className="overflow-hidden rounded-2xl border border-white/70 bg-white/75 shadow-lg shadow-slate-200/40 backdrop-blur-xl">
          <div className="border-b border-slate-200 px-4 pt-2 sm:px-6">
            <div className="flex gap-1 overflow-x-auto">
              {TUTOR_BOOKING_TABS.map((tab) => {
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
                      {counts[tab.value]}
                    </span>

                    {isActive && (
                      <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-violet-600" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-b border-slate-200 p-5">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Assigned lessons
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Showing {visibleBookings.length} of {bookings.length} assigned
                  lessons.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <label className="relative min-w-0 sm:w-72">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />

                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search student, subject..."
                    className="w-full rounded-xl border border-slate-200 bg-white/80 py-2.5 pl-9 pr-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                  />
                </label>

                <input
                  type="date"
                  value={dateFilter}
                  onChange={(event) => setDateFilter(event.target.value)}
                  className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                />
              </div>
            </div>
          </div>

          {visibleBookings.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <GraduationCap className="mx-auto size-10 text-slate-300" />

              <p className="mt-4 font-semibold text-slate-800">
                No assigned lessons found
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Try another tab, search keyword, or date filter.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-sm font-semibold text-violet-700 hover:text-violet-800"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {visibleBookings.map((booking) => (
                <TutorBookingCard
                  key={booking.id}
                  booking={booking}
                  onOpen={() => setSelectedBooking(booking)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {selectedBooking && (
        <TutorLessonDrawer
          bookingId={selectedBooking.id}
          onClose={() => {
            setSelectedBooking(null)
            refetch()
          }}
        />
      )}
    </AppBackground>
  );
}
