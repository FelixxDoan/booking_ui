import { CalendarDays, Clock3, X } from "lucide-react";
import {
  STATUS_META,
  type Booking,
  type BookingStatusHistoryUI,
} from "../../../features/bookings/types/booking.type";
import StatusBadge from "../StatusBage";
import {
  formatCurrency,
  formatDate,
  formatDateTime,
} from "../../../lib/utils/booking";
import SectionTitleAdmin from "../SectionTitleAdmin";
import PersonRow from "../PersonRow";
import DetailItem from "../DetailItem";
import NoteBlock from "../NoteBlock";
import StatusHistoryDetail from "../StatusHistoryDetail";
import { useEffect, useState } from "react";
import { useUpdateInternalNote } from "../../../features/bookings/hooks/useUpdateInternalNote";

export default function BookingDetailDrawerAdmin({
  booking,
  onClose,
  onReassign,
}: {
  booking: Booking;
  onClose: () => void;
  onReassign: () => void;
}) {
  const newestHistory =
    booking.statusHistory[booking.statusHistory.length - 1] ?? null;
  const [selectedHistory, setSelectedHistory] =
    useState<BookingStatusHistoryUI | null>(newestHistory);

  const defaultInternalNote = booking.internalNote ?? "";

  const [internalNoteValue, setInternalNoteValue] =
    useState(defaultInternalNote);

  const { mutate: updateInternalNote, isPending: isUpdatingInternalNote } =
    useUpdateInternalNote();

  useEffect(() => {
    setInternalNoteValue(booking.internalNote ?? "");
  }, [booking.id, booking.internalNote]);

  const hasInternalNoteChanged = internalNoteValue !== defaultInternalNote;

  const handleUpdateInternalNote = () => {
    updateInternalNote({
      id: booking.id,
      internalNote: internalNoteValue,
    });
    onClose()
  };

  const canEditInternalNote = ["PENDING", "CONFIRMED"].includes(booking.status);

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
                    {booking.startTime} – {booking.endTime} ·{" "}
                    {booking.service.durationMinutes} min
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
              <SectionTitleAdmin title="People" />
              <div className="mt-3 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
                <PersonRow label="Student" person={booking.student} />
                <PersonRow label="Tutor" person={booking.tutor} />
              </div>
            </section>

            <section>
              <SectionTitleAdmin title="Booking information" />
              <dl className="mt-3 grid grid-cols-2 gap-x-5 gap-y-4 rounded-2xl border border-slate-200 bg-white p-5 text-sm">
                <DetailItem label="Booking ID" value={booking.id} />
                <DetailItem label="Source" value={booking.source} />
                <DetailItem label="Service code" value={booking.service.code} />
                <DetailItem
                  label="Created"
                  value={formatDateTime(booking.createdAt)}
                />
              </dl>
            </section>

            <section>
              <SectionTitleAdmin title="Notes" />

              <div className="mt-3 space-y-3">
                {booking.studentNote && (
                  <NoteBlock label="Student note" text={booking.studentNote} />
                )}

                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Internal note
                    </p>

                    {canEditInternalNote && hasInternalNoteChanged && (
                      <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700">
                        Unsaved changes
                      </span>
                    )}
                  </div>

                  <textarea
                    value={internalNoteValue}
                    onChange={(event) =>
                      setInternalNoteValue(event.target.value)
                    }
                    disabled={!canEditInternalNote}
                    placeholder="Add an internal note for admin or tutor..."
                    rows={4}
                    className="mt-3 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 disabled:opacity-80"
                  />

                  {!canEditInternalNote && (
                    <p className="mt-2 text-xs text-slate-500">
                      Internal note is locked because this booking is no longer
                      pending or confirmed.
                    </p>
                  )}

                  {canEditInternalNote && hasInternalNoteChanged && (
                    <div className="mt-3 flex justify-end">
                      <button
                        type="button"
                        onClick={handleUpdateInternalNote}
                        disabled={isUpdatingInternalNote}
                        className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isUpdatingInternalNote ? "Updating..." : "Update note"}
                      </button>
                    </div>
                  )}
                </div>

                {booking.cancelReason && (
                  <NoteBlock
                    label="Cancellation reason"
                    text={booking.cancelReason}
                    tone="danger"
                  />
                )}
              </div>
            </section>

            <section>
              <SectionTitleAdmin
                title="Status history"
                suffix={`${booking.statusHistory.length} changes`}
              />

              <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
                <div className="relative space-y-1 before:absolute before:bottom-5 before:left-2.75 before:top-5 before:w-px before:bg-slate-200">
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
                          className={`relative z-10 mt-1.5 size-1.75 shrink-0 rounded-full ring-4 ring-slate-50 ${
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
            onClick={onReassign}
            className="rounded-xl cursor-pointer border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Reassign tutor
          </button>
          <button
            type="button"
            className="rounded-xl cursor-pointer bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
          >
            Update status
          </button>
        </div>
      </aside>
    </div>
  );
}
