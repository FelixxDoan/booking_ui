import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronRight,
  Clock3,
  Search,
  UserRound,
  X,
} from "lucide-react";
import AppBackground from "../../layouts/AppBackground";

type BookingStatus =
  | "PENDING"
  | "CONFIRMED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";

type BookingSource = "STUDENT" | "ADMIN";

type UserSummary = {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
};

type ServiceSummary = {
  id: string;
  code: string;
  name: string;
  subject: string;
  mode: "ONLINE" | "OFFLINE";
  durationMinutes: number;
  price: number;
};

type BookingStatusHistory = {
  id: string;
  fromStatus: BookingStatus | null;
  toStatus: BookingStatus;
  note?: string;
  changedBy?: UserSummary;
  createdAt: string;
};

type Booking = {
  id: string;
  code: string;
  studentId: number;
  tutorId: number | null;
  serviceId: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
  source: BookingSource;
  studentNote?: string;
  internalNote?: string;
  cancelReason?: string;
  cancelledAt?: string;
  student: UserSummary;
  tutor: UserSummary | null;
  service: ServiceSummary;
  statusHistory: BookingStatusHistory[];
  createdAt: string;
  updatedAt: string;
};

const STATUS_OPTIONS: Array<{ value: "ALL" | BookingStatus; label: string }> = [
  { value: "ALL", label: "All statuses" },
  { value: "PENDING", label: "Pending" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "IN_PROGRESS", label: "In progress" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "NO_SHOW", label: "No show" },
];

const STATUS_META: Record<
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
  IN_PROGRESS: {
    label: "In progress",
    badge: "bg-violet-100 text-violet-700",
    dot: "bg-violet-500",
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
  NO_SHOW: {
    label: "No show",
    badge: "bg-slate-200 text-slate-700",
    dot: "bg-slate-500",
  },
};

// UI-only mock data. Replace this constant with data returned by your hook later.
const MOCK_BOOKINGS: Booking[] = [
  {
    id: "booking-1",
    code: "BK-20260619-001",
    studentId: 12,
    tutorId: 5,
    serviceId: "service-math-01",
    bookingDate: "2026-06-19T00:00:00.000Z",
    startTime: "09:00",
    endTime: "10:30",
    status: "CONFIRMED",
    source: "STUDENT",
    studentNote: "I want to review quadratic equations before the final exam.",
    internalNote: "Student prefers examples before theory.",
    student: {
      id: 12,
      fullName: "Nguyen Minh Anh",
      email: "minhanh@example.com",
      phone: "0901 234 567",
    },
    tutor: {
      id: 5,
      fullName: "Tran Quang Huy",
      email: "quanghuy@example.com",
      phone: "0912 345 678",
    },
    service: {
      id: "service-math-01",
      code: "MATH-12-ONLINE",
      name: "Grade 12 Mathematics",
      subject: "Mathematics",
      mode: "ONLINE",
      durationMinutes: 90,
      price: 350000,
    },
    statusHistory: [
      {
        id: "history-1",
        fromStatus: null,
        toStatus: "PENDING",
        note: "Booking created by student.",
        createdAt: "2026-06-17T08:15:00.000Z",
      },
      {
        id: "history-2",
        fromStatus: "PENDING",
        toStatus: "CONFIRMED",
        note: "Tutor assigned and schedule confirmed.",
        changedBy: {
          id: 1,
          fullName: "Admin User",
          email: "admin@example.com",
        },
        createdAt: "2026-06-17T09:02:00.000Z",
      },
    ],
    createdAt: "2026-06-17T08:15:00.000Z",
    updatedAt: "2026-06-17T09:02:00.000Z",
  },
  {
    id: "booking-2",
    code: "BK-20260619-002",
    studentId: 18,
    tutorId: null,
    serviceId: "service-english-01",
    bookingDate: "2026-06-20T00:00:00.000Z",
    startTime: "14:00",
    endTime: "15:00",
    status: "PENDING",
    source: "STUDENT",
    studentNote: "Speaking practice for an upcoming IELTS mock test.",
    student: {
      id: 18,
      fullName: "Le Hoang Nam",
      email: "hoangnam@example.com",
      phone: "0988 112 233",
    },
    tutor: null,
    service: {
      id: "service-english-01",
      code: "IELTS-SPK",
      name: "IELTS Speaking Practice",
      subject: "English",
      mode: "ONLINE",
      durationMinutes: 60,
      price: 280000,
    },
    statusHistory: [
      {
        id: "history-3",
        fromStatus: null,
        toStatus: "PENDING",
        note: "Booking created by student.",
        createdAt: "2026-06-18T13:25:00.000Z",
      },
    ],
    createdAt: "2026-06-18T13:25:00.000Z",
    updatedAt: "2026-06-18T13:25:00.000Z",
  },
  {
    id: "booking-3",
    code: "BK-20260618-004",
    studentId: 22,
    tutorId: 9,
    serviceId: "service-physics-01",
    bookingDate: "2026-06-18T00:00:00.000Z",
    startTime: "19:00",
    endTime: "20:30",
    status: "COMPLETED",
    source: "ADMIN",
    student: {
      id: 22,
      fullName: "Pham Gia Bao",
      email: "giabao@example.com",
    },
    tutor: {
      id: 9,
      fullName: "Vo Thu Trang",
      email: "thutrang@example.com",
    },
    service: {
      id: "service-physics-01",
      code: "PHY-11-OFFLINE",
      name: "Grade 11 Physics",
      subject: "Physics",
      mode: "OFFLINE",
      durationMinutes: 90,
      price: 400000,
    },
    statusHistory: [
      {
        id: "history-4",
        fromStatus: null,
        toStatus: "PENDING",
        createdAt: "2026-06-16T03:20:00.000Z",
      },
      {
        id: "history-5",
        fromStatus: "PENDING",
        toStatus: "CONFIRMED",
        note: "Tutor assigned by admin.",
        changedBy: {
          id: 1,
          fullName: "Admin User",
          email: "admin@example.com",
        },
        createdAt: "2026-06-16T03:42:00.000Z",
      },
      {
        id: "history-6",
        fromStatus: "CONFIRMED",
        toStatus: "IN_PROGRESS",
        changedBy: {
          id: 9,
          fullName: "Vo Thu Trang",
          email: "thutrang@example.com",
        },
        createdAt: "2026-06-18T12:00:00.000Z",
      },
      {
        id: "history-7",
        fromStatus: "IN_PROGRESS",
        toStatus: "COMPLETED",
        note: "Lesson completed successfully.",
        changedBy: {
          id: 9,
          fullName: "Vo Thu Trang",
          email: "thutrang@example.com",
        },
        createdAt: "2026-06-18T13:31:00.000Z",
      },
    ],
    createdAt: "2026-06-16T03:20:00.000Z",
    updatedAt: "2026-06-18T13:31:00.000Z",
  },
  {
    id: "booking-4",
    code: "BK-20260617-006",
    studentId: 25,
    tutorId: 5,
    serviceId: "service-math-01",
    bookingDate: "2026-06-17T00:00:00.000Z",
    startTime: "16:00",
    endTime: "17:30",
    status: "CANCELLED",
    source: "STUDENT",
    cancelReason: "Student had an unexpected school activity.",
    cancelledAt: "2026-06-16T10:45:00.000Z",
    student: {
      id: 25,
      fullName: "Do Ha Linh",
      email: "halinh@example.com",
    },
    tutor: {
      id: 5,
      fullName: "Tran Quang Huy",
      email: "quanghuy@example.com",
    },
    service: {
      id: "service-math-01",
      code: "MATH-12-ONLINE",
      name: "Grade 12 Mathematics",
      subject: "Mathematics",
      mode: "ONLINE",
      durationMinutes: 90,
      price: 350000,
    },
    statusHistory: [
      {
        id: "history-8",
        fromStatus: null,
        toStatus: "PENDING",
        createdAt: "2026-06-15T05:12:00.000Z",
      },
      {
        id: "history-9",
        fromStatus: "PENDING",
        toStatus: "CANCELLED",
        note: "Student had an unexpected school activity.",
        changedBy: {
          id: 25,
          fullName: "Do Ha Linh",
          email: "halinh@example.com",
        },
        createdAt: "2026-06-16T10:45:00.000Z",
      },
    ],
    createdAt: "2026-06-15T05:12:00.000Z",
    updatedAt: "2026-06-16T10:45:00.000Z",
  },
];

export default function AdminBookingsPage() {
  const bookings = MOCK_BOOKINGS;
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | BookingStatus>(
    "ALL",
  );
  const [dateFilter, setDateFilter] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const filteredBookings = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const matchesSearch =
        !normalizedSearch ||
        booking.code.toLowerCase().includes(normalizedSearch) ||
        booking.student.fullName.toLowerCase().includes(normalizedSearch) ||
        booking.tutor?.fullName.toLowerCase().includes(normalizedSearch) ||
        booking.service.name.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "ALL" || booking.status === statusFilter;
      const matchesDate =
        !dateFilter || toDateInputValue(booking.bookingDate) === dateFilter;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [bookings, dateFilter, search, statusFilter]);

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
                Review lesson schedules, assignments, and booking status history.
              </p>
            </div>
            <p className="text-sm text-slate-500">
              Showing {filteredBookings.length} of {bookings.length} bookings
            </p>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total bookings" value={stats.total} />
          <StatCard label="Pending assignment" value={stats.pending} tone="amber" />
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
                      onClick={() => setSelectedBooking(booking)}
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
                          {booking.student.fullName}
                        </p>
                        <p className="mt-1 max-w-40 truncate text-xs text-slate-500">
                          {booking.student.email}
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
                          {booking.service.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {booking.service.mode} · {booking.service.durationMinutes} min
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
            </div>
          )}
        </section>
      </div>

      {selectedBooking && (
        <BookingDetailDrawer
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
        />
      )}
    </AppBackground>
  );
}

function BookingDetailDrawer({
  booking,
  onClose,
}: {
  booking: Booking;
  onClose: () => void;
}) {
  const newestHistory =
    booking.statusHistory[booking.statusHistory.length - 1] ?? null;
  const [selectedHistory, setSelectedHistory] =
    useState<BookingStatusHistory | null>(newestHistory);

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close booking details"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm"
      />

      <aside className="absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col border-l border-white/70 bg-slate-50 shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 bg-white/90 px-5 py-4 backdrop-blur-xl sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-mono text-sm font-semibold text-violet-700">
                {booking.code}
              </p>
              <StatusBadge status={booking.status} />
            </div>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              Booking details
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="space-y-6 p-5 sm:p-6">
            <section className="grid gap-4 rounded-2xl bg-violet-600 p-5 text-white sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-200">
                  Lesson schedule
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <CalendarDays className="size-4 text-violet-200" />
                  <p className="font-semibold">
                    {formatDate(booking.bookingDate, true)}
                  </p>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <Clock3 className="size-4 text-violet-200" />
                  <p className="text-sm text-violet-50">
                    {booking.startTime} – {booking.endTime} · {booking.service.durationMinutes} min
                  </p>
                </div>
              </div>
              <div className="sm:border-l sm:border-violet-400/50 sm:pl-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-200">
                  Service
                </p>
                <p className="mt-3 font-semibold">{booking.service.name}</p>
                <p className="mt-1 text-sm text-violet-100">
                  {booking.service.subject} · {booking.service.mode}
                </p>
                <p className="mt-2 text-sm font-semibold">
                  {formatCurrency(booking.service.price)}
                </p>
              </div>
            </section>

            <section>
              <SectionTitle title="People" />
              <div className="mt-3 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
                <PersonRow label="Student" person={booking.student} />
                <PersonRow label="Tutor" person={booking.tutor} />
              </div>
            </section>

            <section>
              <SectionTitle title="Booking information" />
              <dl className="mt-3 grid grid-cols-2 gap-x-5 gap-y-4 rounded-2xl border border-slate-200 bg-white p-5 text-sm">
                <DetailItem label="Booking ID" value={booking.id} monospace />
                <DetailItem label="Source" value={booking.source} />
                <DetailItem label="Service code" value={booking.service.code} />
                <DetailItem label="Created" value={formatDateTime(booking.createdAt)} />
              </dl>
            </section>

            {(booking.studentNote ||
              booking.internalNote ||
              booking.cancelReason) && (
              <section>
                <SectionTitle title="Notes" />
                <div className="mt-3 space-y-3">
                  {booking.studentNote && (
                    <NoteBlock label="Student note" text={booking.studentNote} />
                  )}
                  {booking.internalNote && (
                    <NoteBlock label="Internal note" text={booking.internalNote} />
                  )}
                  {booking.cancelReason && (
                    <NoteBlock
                      label="Cancellation reason"
                      text={booking.cancelReason}
                      tone="danger"
                    />
                  )}
                </div>
              </section>
            )}

            <section>
              <SectionTitle
                title="Status history"
                suffix={`${booking.statusHistory.length} changes`}
              />

              <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
                <div className="relative space-y-1 before:absolute before:bottom-5 before:left-[11px] before:top-5 before:w-px before:bg-slate-200">
                  {[...booking.statusHistory].reverse().map((history) => {
                    const isSelected = selectedHistory?.id === history.id;

                    return (
                      <button
                        key={history.id}
                        type="button"
                        onClick={() => setSelectedHistory(history)}
                        className={`relative flex w-full gap-3 rounded-xl p-2 text-left transition ${
                          isSelected ? "bg-violet-50" : "hover:bg-white"
                        }`}
                      >
                        <span
                          className={`relative z-10 mt-1.5 size-[7px] shrink-0 rounded-full ring-4 ring-slate-50 ${
                            STATUS_META[history.toStatus].dot
                          }`}
                        />
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-slate-800">
                            {STATUS_META[history.toStatus].label}
                          </span>
                          <span className="mt-1 block text-xs text-slate-500">
                            {formatDateTime(history.createdAt)}
                          </span>
                          <span className="mt-1 block truncate text-xs text-slate-400">
                            {history.changedBy?.fullName ?? "System"}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {selectedHistory && (
                  <StatusHistoryDetail history={selectedHistory} />
                )}
              </div>
            </section>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 bg-white/90 p-4 backdrop-blur-xl sm:flex-row sm:justify-end">
          <button
            type="button"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Assign tutor
          </button>
          <button
            type="button"
            className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
          >
            Update status
          </button>
        </div>
      </aside>
    </div>
  );
}

function StatCard({
  label,
  value,
  tone = "slate",
}: {
  label: string;
  value: number;
  tone?: "slate" | "amber" | "sky" | "emerald";
}) {
  const tones = {
    slate: "bg-slate-900",
    amber: "bg-amber-500",
    sky: "bg-sky-500",
    emerald: "bg-emerald-500",
  };

  return (
    <div className="rounded-2xl border border-white/70 bg-white/70 p-5 shadow-md shadow-slate-200/40 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className={`size-2 rounded-full ${tones[tone]}`} />
      </div>
      <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: BookingStatus }) {
  const meta = STATUS_META[status];

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${meta.badge}`}
    >
      {meta.label}
    </span>
  );
}

function SectionTitle({ title, suffix }: { title: string; suffix?: string }) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-sm font-bold uppercase tracking-wide text-slate-800">
        {title}
      </h3>
      {suffix && <span className="text-xs text-slate-400">{suffix}</span>}
    </div>
  );
}

function PersonRow({
  label,
  person,
}: {
  label: string;
  person: UserSummary | null;
}) {
  return (
    <div className="flex items-center gap-3 p-4">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700">
        <UserRound className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-400">{label}</p>
        {person ? (
          <>
            <p className="mt-0.5 font-semibold text-slate-800">
              {person.fullName}
            </p>
            <p className="mt-0.5 truncate text-xs text-slate-500">
              {[person.email, person.phone].filter(Boolean).join(" · ")}
            </p>
          </>
        ) : (
          <p className="mt-0.5 text-sm font-semibold text-amber-600">
            Not assigned yet
          </p>
        )}
      </div>
    </div>
  );
}

function DetailItem({
  label,
  value,
  monospace = false,
}: {
  label: string;
  value: string;
  monospace?: boolean;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-medium text-slate-400">{label}</dt>
      <dd
        className={`mt-1 truncate font-medium text-slate-700 ${
          monospace ? "font-mono text-xs" : ""
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

function NoteBlock({
  label,
  text,
  tone = "default",
}: {
  label: string;
  text: string;
  tone?: "default" | "danger";
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        tone === "danger"
          ? "border-rose-200 bg-rose-50"
          : "border-slate-200 bg-white"
      }`}
    >
      <p
        className={`text-xs font-semibold uppercase tracking-wide ${
          tone === "danger" ? "text-rose-600" : "text-slate-400"
        }`}
      >
        {label}
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-700">{text}</p>
    </div>
  );
}

function StatusHistoryDetail({ history }: { history: BookingStatusHistory }) {
  return (
    <div className="h-fit rounded-2xl border border-violet-200 bg-white p-4 shadow-sm shadow-violet-100/60">
      <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">
        Status detail
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {history.fromStatus ? (
          <StatusBadge status={history.fromStatus} />
        ) : (
          <span className="text-xs font-medium text-slate-400">Created</span>
        )}
        <ChevronRight className="size-4 text-slate-300" />
        <StatusBadge status={history.toStatus} />
      </div>

      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="text-xs text-slate-400">Changed by</dt>
          <dd className="mt-1 font-medium text-slate-700">
            {history.changedBy?.fullName ?? "System"}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-400">Changed at</dt>
          <dd className="mt-1 font-medium text-slate-700">
            {formatDateTime(history.createdAt)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-400">Note</dt>
          <dd className="mt-1 leading-6 text-slate-700">
            {history.note || "No note was provided for this status change."}
          </dd>
        </div>
      </dl>
    </div>
  );
}

function formatDate(value: string, includeWeekday = false) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: includeWeekday ? "long" : undefined,
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatCurrency(value: number) {
  return `${Number(value).toLocaleString("vi-VN")}đ`;
}

function toDateInputValue(value: string) {
  return value.slice(0, 10);
}
