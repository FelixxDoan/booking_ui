import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Search } from "lucide-react";
import AppBackground from "../../layouts/AppBackground";
import { useGetAllBookings } from "../../features/bookings/hooks/useGetAllBookings";
import {
  STATUS_OPTIONS,
  type Booking,
  type BookingStatus,
} from "../../features/bookings/types/booking.type";
import LoadingBookings from "../../components/booking/LoadingBooking";
import StatCard from "../../components/booking/StatCard";
import { formatDate, toDateInputValue } from "../../lib/utils/booking";
import StatusBadge from "../../components/booking/StatusBage";
import BookingDetailDrawerAdmin from "../../components/booking/admin/BookingDetailDrawerAdmin";
import AdminReassignBookingDrawer from "../../components/booking/admin/AdminReassignBookingDrawer";

export default function AdminBookingsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | BookingStatus>(
    "ALL",
  );
  const [dateFilter, setDateFilter] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [drawerMode, setDrawerMode] = useState<"detail" | "reassign" | null>(
    null,
  );

  const openDetailDrawer = (booking: Booking) => {
    setSelectedBooking(booking);
    setDrawerMode("detail");
  };

  const closeDrawer = () => {
    setSelectedBooking(null);
    setDrawerMode(null);
  };

  const {
    data: bookingData,
    isLoading,
    isError,
    refetch,
  } = useGetAllBookings({ page, pageSize });

  const { data: bookings = [], meta } = bookingData ?? {};
  const currentPage = meta?.page ?? page;
  const totalPage = meta?.totalPage ?? 1;
  const totalRecords = meta?.totalRecords ?? bookings.length;

  const canPrev = currentPage > 1;
  const canNext = currentPage < totalPage;

  const goToPrevPage = () => {
    if (canPrev) setPage((prev) => prev - 1);
  };

  const goToNextPage = () => {
    if (canNext) setPage((prev) => prev + 1);
  };

  const handlePageSizeChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setPageSize(Number(event.target.value));
    setPage(1);
  };

  const normalize = (v?: string) => v?.toLowerCase() ?? "";

  const filteredBookings = useMemo(() => {
    const q = normalize(search.trim());

    return (bookings ?? []).filter((b) => {
      const code = normalize(b.code);
      const student = normalize(b.student?.fullName);
      const tutor = normalize(b.tutor?.fullName ?? "Not assigned");
      const service = normalize(b.service?.name);

      const matchesSearch =
        !q ||
        code.includes(q) ||
        student.includes(q) ||
        tutor.includes(q) ||
        service.includes(q);

      const matchesStatus = statusFilter === "ALL" || b.status === statusFilter;

      const matchesDate =
        !dateFilter || toDateInputValue(b.bookingDate) === dateFilter;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [bookings, search, statusFilter, dateFilter]);
  if (isLoading) {
    return <LoadingBookings />;
  }

  if (isError) {
    refetch();
  }
  const stats = {
    total: bookings.length,
    pending: bookings.filter((item) => item.status === "PENDING").length,
    confirmed: bookings.filter((item) => item.status === "CONFIRMED").length,
    completed: bookings.filter((item) => item.status === "COMPLETED").length,
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("ALL");
    setDateFilter("");
  };

  return (
    <AppBackground>
      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
        <header className="rounded-2xl border border-white/70 bg-white/75 p-6 shadow-lg shadow-slate-200/40 backdrop-blur-xl">
          <p className="text-sm font-medium text-slate-500">Admin Panel</p>
          <div className="mt-1 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Booking Management
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Review lesson schedules, assignments, and booking status
                history.
              </p>
            </div>
            <p className="text-sm text-slate-500">
              Showing {filteredBookings.length} of {bookings.length} bookings
            </p>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total bookings" value={stats.total} />
          <StatCard
            label="Pending assignment"
            value={stats.pending}
            tone="amber"
          />
          <StatCard label="Confirmed" value={stats.confirmed} tone="sky" />
          <StatCard label="Completed" value={stats.completed} tone="emerald" />
        </section>

        <section className="overflow-hidden rounded-2xl border border-white/70 bg-white/75 shadow-lg shadow-slate-200/40 backdrop-blur-xl">
          <div className="border-b border-slate-200 p-5">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Bookings List
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Select a row to inspect booking and status details.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <label className="relative min-w-0 sm:w-64">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Code, student, tutor..."
                    className="w-full rounded-xl border border-slate-200 bg-white/80 py-2.5 pl-9 pr-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                  />
                </label>

                <select
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(event.target.value as "ALL" | BookingStatus)
                  }
                  className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                >
                  {STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                <input
                  type="date"
                  value={dateFilter}
                  onChange={(event) => setDateFilter(event.target.value)}
                  className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                />
              </div>
            </div>
          </div>

          {filteredBookings.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <CalendarDays className="mx-auto size-9 text-slate-300" />
              <p className="mt-4 font-semibold text-slate-800">
                No bookings found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try changing the search term or current filters.
              </p>
              <button
                onClick={clearFilters}
                className="mt-4 text-sm font-semibold text-violet-700 hover:text-violet-800"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-left text-sm">
                <thead className="bg-white/60 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Booking</th>
                    <th className="px-5 py-3">Schedule</th>
                    <th className="px-5 py-3">Student</th>
                    <th className="px-5 py-3">Tutor</th>
                    <th className="px-5 py-3">Service</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Details</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredBookings.map((booking) => (
                    <tr
                      key={booking.id}
                      onClick={() => openDetailDrawer(booking)}
                      
                      className="group cursor-pointer transition hover:bg-violet-50/60"
                    >
                      <td className="px-5 py-4">
                        <p className="font-mono text-xs font-semibold text-slate-700">
                          {booking.code}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {booking.source === "STUDENT"
                            ? "Student booking"
                            : "Created by admin"}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">
                          {formatDate(booking.bookingDate)}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {booking.startTime} – {booking.endTime}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">
                          {booking.student?.fullName ?? "Unknown student"}
                        </p>
                        <p className="mt-1 max-w-40 truncate text-xs text-slate-500">
                          {booking.student?.email ?? "No email"}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        {booking.tutor ? (
                          <>
                            <p className="font-medium text-slate-800">
                              {booking.tutor.fullName}
                            </p>
                            <p className="mt-1 text-xs text-emerald-600">
                              Assigned
                            </p>
                          </>
                        ) : (
                          <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700">
                            Unassigned
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">
                          {booking.service?.name ?? "No service"}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {booking.service?.mode ?? "-"} ·{" "}
                          {booking.service?.durationMinutes ?? "-"} min
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={booking.status} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          aria-label={`View ${booking.code}`}
                          className="inline-flex size-8 items-center justify-center rounded-lg text-slate-400 transition group-hover:bg-violet-100 group-hover:text-violet-700"
                        >
                          <ChevronRight className="size-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-500">
                  Page{" "}
                  <span className="font-semibold text-slate-800">
                    {currentPage}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-slate-800">
                    {totalPage}
                  </span>{" "}
                  ·{" "}
                  <span className="font-semibold text-slate-800">
                    {totalRecords}
                  </span>{" "}
                  records
                </p>

                <div className="flex items-center gap-3">
                  <select
                    value={pageSize}
                    onChange={handlePageSizeChange}
                    className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                  >
                    <option value={5}>5 / page</option>
                    <option value={10}>10 / page</option>
                    <option value={20}>20 / page</option>
                    <option value={50}>50 / page</option>
                  </select>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goToPrevPage}
                      disabled={!canPrev}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <ChevronLeft className="size-4" />
                    </button>

                    <button
                      type="button"
                      onClick={goToNextPage}
                      disabled={!canNext}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <ChevronRight className="size-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {selectedBooking && drawerMode === "detail" && (
        <BookingDetailDrawerAdmin
          booking={selectedBooking}
          onClose={closeDrawer}
          onReassign={() => setDrawerMode("reassign")}
        />
      )}

      {selectedBooking && drawerMode === "reassign" && (
        <AdminReassignBookingDrawer
          booking={selectedBooking}
          onClose={closeDrawer}
          onBack={() => setDrawerMode("detail")}
        />
      )}
    </AppBackground>
  );
}
