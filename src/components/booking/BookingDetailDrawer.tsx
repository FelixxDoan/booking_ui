import { CalendarDays, Clock3, Laptop, MapPin, UserRound } from "lucide-react";

import {
  STATUS_META
} from "../../features/bookings/types/booking.type";

import {
  formatCurrency,
  formatDate,
  formatDateTime,
  formatLabel,
  getStatusDescription,
  isUpcoming,
} from "../../lib/utils/booking";

import StatusBadge from "./StatusBage";
import SectionTitle from "./SectionTitle";
import DetailItem from "./DetailItem";
import { useState } from "react";
import { useCancelBooking } from "../../features/bookings/hooks/useCancelBooking";
import { useGetDetailsBooking } from "../../features/bookings/hooks/useGetDetailsBooking";

import LoadingState from "../common/LoadingState";
import ErrorState from "../common/ErrorState";
import { useReschedule } from "../../features/bookings/hooks/useRescheduleBooking";

export default function BookingDetailDrawer({
  bookingId,
  onClose,
}: {
  bookingId: string;
  onClose: () => void;
}) {
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("");

  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);

const [newDate, setNewDate] = useState("");
const [newStartTime, setNewStartTime] = useState("");
const [newEndTime, setNewEndTime] = useState("");

  const {
    data: booking,
    isLoading,
    isError,
    refetch,
  } = useGetDetailsBooking(bookingId);
  const { mutate: cancel } = useCancelBooking();

  const {mutate: reschedule} = useReschedule()

  if (isLoading) return <LoadingState text="Loading booking detail..." />;

  if (isError || !booking)
    return (
      <ErrorState message="Cannot load booking detail" onRetry={refetch} />
    );

  const canManage = isUpcoming(booking.status);

  const closeCancelModal = () => {
    setIsCancelModalOpen(false);
    setCancelReason("");
  };

  const handleCancel = () => {
    const reason = cancelReason.trim();

    if (!reason) return;
    cancel({ id: booking.id, cancelReason: reason });

    closeCancelModal();
  };

const closeRescheduleModal = () => {
  setIsRescheduleModalOpen(false);
  setNewDate("");
  setNewStartTime("");
  setNewEndTime("");
};

  const handleReschedule = () => {
  if (!newDate || !newStartTime || !newEndTime) return;

  reschedule({
    id: booking.id,
    rescheduleInput: {
      newBookingDate: newDate,
      newStartTime,
      newEndTime,
    }
  });

  closeRescheduleModal();
};

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close booking details"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm"
      />

      <aside className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col border-l border-white/70 bg-slate-50 shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 bg-white/90 px-5 py-4 backdrop-blur-xl sm:px-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-mono text-sm font-semibold text-violet-700">
                {booking.code}
              </p>

              <StatusBadge status={booking.status} />
            </div>

            <h2 className="mt-2 text-xl font-bold text-slate-900">
              Lesson details
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-9 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <CalendarDays className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="space-y-6">
            <section className="rounded-2xl bg-violet-600 p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-200">
                Lesson schedule
              </p>

              <h3 className="mt-3 text-xl font-bold">{booking.service.name}</h3>

              <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                <p className="flex items-center gap-2">
                  <CalendarDays className="size-4 text-violet-200" />
                  {formatDate(booking.bookingDate, true)}
                </p>

                <p className="flex items-center gap-2">
                  <Clock3 className="size-4 text-violet-200" />
                  {booking.startTime} – {booking.endTime}
                </p>

                <p className="flex items-center gap-2">
                  {booking.service.mode === "ONLINE" ? (
                    <Laptop className="size-4 text-violet-200" />
                  ) : (
                    <MapPin className="size-4 text-violet-200" />
                  )}
                  {formatLabel(booking.service.mode)} lesson
                </p>

                <p className="font-semibold">
                  {formatCurrency(booking.service.price)}
                </p>
              </div>
            </section>

            <section>
              <SectionTitle title="Tutor" />

              <div className="mt-3 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700">
                  <UserRound className="size-5" />
                </span>

                <div className="min-w-0">
                  {booking.tutor ? (
                    <>
                      <p className="font-semibold text-slate-800">
                        {booking.tutor.fullName}
                      </p>

                      <p className="mt-1 truncate text-sm text-slate-500">
                        {booking.tutor.tutorProfile?.headline ??
                          booking.tutor.email}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-semibold text-amber-700">
                        Tutor assignment pending
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        You will see tutor information after confirmation.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </section>

            <section>
              <SectionTitle title="Booking information" />

              <dl className="mt-3 grid grid-cols-2 gap-x-5 gap-y-4 rounded-2xl border border-slate-200 bg-white p-5">
                <DetailItem label="Booking code" value={booking.code} />
                <DetailItem label="Service code" value={booking.service.code} />
                <DetailItem label="Subject" value={booking.service.subject} />

                <DetailItem
                  label="Level"
                  value={formatLabel(booking.service.level)}
                />

                <DetailItem
                  label="Duration"
                  value={`${booking.service.durationMinutes} minutes`}
                />

                <DetailItem
                  label="Booked on"
                  value={formatDate(booking.createdAt)}
                />
              </dl>
            </section>

            {booking.studentNote && (
              <section>
                <SectionTitle title="Your note" />

                <p className="mt-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700">
                  {booking.studentNote}
                </p>
              </section>
            )}

            {booking.cancelReason && (
              <section>
                <SectionTitle title="Cancellation reason" />

                <div className="mt-3 rounded-2xl border border-rose-200 bg-rose-50 p-4">
                  <p className="text-sm leading-6 text-rose-700">
                    {booking.cancelReason}
                  </p>

                  {booking.cancelledAt && (
                    <p className="mt-2 text-xs text-rose-500">
                      Cancelled on {formatDateTime(booking.cancelledAt)}
                    </p>
                  )}
                </div>
              </section>
            )}

            <section>
              <SectionTitle title="Booking status" />

              <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`size-2.5 rounded-full ${
                      STATUS_META[booking.status].dot
                    }`}
                  />

                  <div>
                    <p className="font-semibold text-slate-800">
                      {STATUS_META[booking.status].label}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      {getStatusDescription(booking.status)}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="border-t border-slate-200 bg-white/90 p-4 backdrop-blur-xl">
          {canManage ? (
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setIsCancelModalOpen(true)}
                className="rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
              >
                Cancel booking
              </button>

              <button
                type="button"
                onClick={() => setIsRescheduleModalOpen(true)}
                className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
              >
                Reschedule
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Close
            </button>
          )}
        </div>
      </aside>
      {isCancelModalOpen && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close cancel modal"
            onClick={closeCancelModal}
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900">Cancel booking</h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Please enter the reason for cancelling this booking.
            </p>

            <div className="mt-4">
              <label
                htmlFor="cancelReason"
                className="text-sm font-semibold text-slate-700"
              >
                Cancellation reason
              </label>

              <textarea
                id="cancelReason"
                value={cancelReason}
                onChange={(event) => setCancelReason(event.target.value)}
                rows={4}
                placeholder="Enter your reason..."
                className="mt-2 w-full resize-none rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
              />
            </div>

            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeCancelModal}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Keep booking
              </button>

              <button
                type="button"
                onClick={handleCancel}
                disabled={!cancelReason.trim()}
                className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:bg-rose-300"
              >
                Confirm cancel
              </button>
            </div>
          </div>
        </div>
      )}
      {isRescheduleModalOpen && (
  <div className="absolute inset-0 z-[60] flex items-center justify-center p-4">
    <button
      type="button"
      aria-label="Close reschedule modal"
      onClick={closeRescheduleModal}
      className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
    />

    <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
      <h3 className="text-lg font-bold text-slate-900">Reschedule booking</h3>

      <p className="mt-2 text-sm text-slate-500">
        Choose new date and time for this lesson.
      </p>

      {/* DATE */}
      <div className="mt-4">
        <label className="text-sm font-semibold text-slate-700">
          New date
        </label>
        <input
          type="date"
          value={newDate}
          onChange={(e) => setNewDate(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
        />
      </div>

      {/* TIME */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-semibold text-slate-700">
            Start time
          </label>
          <input
            type="time"
            value={newStartTime}
            onChange={(e) => setNewStartTime(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700">
            End time
          </label>
          <input
            type="time"
            value={newEndTime}
            onChange={(e) => setNewEndTime(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
          />
        </div>
      </div>

      {/* ACTIONS */}
      <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={closeRescheduleModal}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleReschedule}
          disabled={!newDate || !newStartTime || !newEndTime}
          className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:bg-violet-300"
        >
          Confirm reschedule
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}
