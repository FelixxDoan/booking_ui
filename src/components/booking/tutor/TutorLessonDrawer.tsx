import TutorStatusBadge from "./TutorStatusBadge";
import { formatDate } from "../../../lib/utils/booking";
import { BookOpen, GraduationCap, UserRound, X } from "lucide-react";
import type {
  Booking,
  BookingStatus,
} from "../../../features/bookings/types/booking.type";
import { useEffect, useState } from "react";
import { useUpdateBooking } from "../../../features/bookings/hooks/useUpdateBooking";
import { useGetDetailsBooking } from "../../../features/bookings/hooks/useGetDetailsBooking";
import LoadingState from "../../common/LoadingState";
import ErrorState from "../../common/ErrorState";
import { useUpdateInternalNote } from "../../../features/bookings/hooks/useUpdateInternalNote";

export default function TutorLessonDrawer({
  bookingId,
  onClose,
}: {
  bookingId: string;
  onClose: () => void;
}) {
  const {
    data: booking,
    isLoading,
    isError,
    refetch,
  } = useGetDetailsBooking(bookingId);

  const { mutate: updateBooking } = useUpdateBooking();

  const { mutate: updateInternalNote, isPending: isUpdatingInternalNote } =
    useUpdateInternalNote();

  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [internalNoteValue, setInternalNoteValue] = useState("");

  useEffect(() => {
    if (!booking) return;

    setInternalNoteValue(booking.internalNote ?? "");
  }, [booking?.id, booking?.internalNote]);

  if (isLoading) {
    return <LoadingState text="Loading booking detail..." />;
  }

  if (isError || !booking) {
    return (
      <ErrorState message="Cannot load booking detail" onRetry={refetch} />
    );
  }

  const defaultInternalNote = booking.internalNote ?? "";

  const hasInternalNoteChanged = internalNoteValue !== defaultInternalNote;

  const canEditInternalNote = ["PENDING", "CONFIRMED"].includes(booking.status);

  const handleUpdateStatusBooking = (status: BookingStatus) => {
    updateBooking(
      {
        id: bookingId,
        payload: {
          status,
          note: rejectReason.trim() || undefined,
        },
      },
      {
        onSuccess: () => {
          setShowRejectModal(false);
          setRejectReason("");
          onClose();
        },
      },
    );
  };

  const handleUpdateInternalNote = () => {
    updateInternalNote(
      {
        id: booking.id,
        internalNote: internalNoteValue,
      },
      {
        onSuccess: () => {
          onClose();
        },
      },
    );
  };

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close overlay"
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm"
      />

      <aside className="absolute right-0 top-0 h-full w-full max-w-xl overflow-y-auto bg-white shadow-2xl">
        <div className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 px-6 py-4 backdrop-blur-xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                Lesson details
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex size-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        <div className="space-y-5 p-6">
          <section className="rounded-2xl bg-slate-900 p-5 text-white">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-300">Current status</p>
                <div className="mt-2">
                  <TutorStatusBadge status={booking.status} />
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm text-slate-300">Schedule</p>
                <p className="mt-1 font-semibold">
                  {formatDate(booking.bookingDate, true)}
                </p>
                <p className="text-sm text-slate-300">
                  {booking.startTime} – {booking.endTime}
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <BookOpen className="size-4 text-violet-600" />
              Lesson
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <InfoItem label="Service" value={booking.service.name} />
              <InfoItem label="Subject" value={booking.service.subject} />
              <InfoItem label="Level" value={booking.service.level} />
              <InfoItem
                label="Duration"
                value={`${booking.service.durationMinutes} minutes`}
              />
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <UserRound className="size-4 text-violet-600" />
              Student
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <InfoItem label="Name" value={booking.student.fullName} />
            </div>
          </section>

          {booking.studentNote && (
            <section className="rounded-2xl border border-slate-200 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <GraduationCap className="size-4 text-violet-600" />
                Student note
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {booking.studentNote}
              </p>
            </section>
          )}

          <section className="rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <GraduationCap className="size-4 text-violet-600" />
              Internal note
              {canEditInternalNote && hasInternalNoteChanged && (
                <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700">
                  Unsaved changes
                </span>
              )}
            </div>
            <textarea
              value={internalNoteValue}
              onChange={(event) => setInternalNoteValue(event.target.value)}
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
          </section>

          {getTutorAction(booking.status) && (
            <section className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">
                Tutor actions
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {booking.status === "PENDING" && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        handleUpdateStatusBooking("CONFIRMED");
                      }}
                      className="
                rounded-xl
                bg-violet-600
                px-4
                py-2.5
                text-sm
                font-semibold
                text-white
                transition
                hover:bg-violet-700
                "
                    >
                      Accept lesson
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowRejectModal(true)}
                      className="
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-2.5
                text-sm
                font-semibold
                text-slate-700
                transition
                hover:bg-rose-50
                hover:text-rose-700
                "
                    >
                      Reject lesson
                    </button>
                  </>
                )}

                {booking.status === "CONFIRMED" && (
                  <button
                    type="button"
                    onClick={() => {
                      handleUpdateStatusBooking("IN_PROGRESS");
                    }}
                    className="
              rounded-xl
              bg-violet-600
              px-4
              py-2.5
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-violet-700
              "
                  >
                    Start lesson
                  </button>
                )}

                {booking.status === "IN_PROGRESS" && (
                  <button
                    type="button"
                    onClick={() => handleUpdateStatusBooking("COMPLETED")}
                    className="
              rounded-xl
              bg-emerald-600
              px-4
              py-2.5
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-emerald-700
              "
                  >
                    Mark completed
                  </button>
                )}
              </div>

              <p className="mt-3 text-xs leading-5 text-slate-500">
                Actions depend on current booking status.
              </p>
            </section>
          )}
        </div>
      </aside>
      {showRejectModal && (
        <div
          className="
fixed
inset-0
z-60
flex
items-center
justify-center
bg-slate-900/40
backdrop-blur-sm
"
        >
          <div
            className="
w-full
max-w-md
rounded-2xl
bg-white
p-6
shadow-2xl
"
          >
            <h3
              className="
text-lg
font-bold
text-slate-900
"
            >
              Reject lesson
            </h3>

            <p
              className="
mt-2
text-sm
text-slate-500
"
            >
              Please provide a reason before rejecting this booking.
            </p>

            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="
Example: I am unavailable at this time...
"
              rows={4}
              className="
mt-4
w-full
resize-none
rounded-xl
border
border-slate-200
p-3
text-sm
outline-none
focus:border-violet-400
focus:ring-4
focus:ring-violet-100
"
            />

            <div
              className="
mt-5
flex
justify-end
gap-3
"
            >
              <button
                type="button"
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectReason("");
                }}
                className="
rounded-xl
border
border-slate-200
px-4
py-2.5
text-sm
font-semibold
text-slate-700
hover:bg-slate-50
"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={!rejectReason.trim()}
                onClick={() => {
                  handleUpdateStatusBooking("CANCELLED");
                  setShowRejectModal(false);
                  setRejectReason("");
                }}
                className="
rounded-xl
bg-rose-600
px-4
py-2.5
text-sm
font-semibold
text-white
transition
hover:bg-rose-700
disabled:cursor-not-allowed
disabled:bg-slate-300
"
              >
                Confirm reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-1 text-sm font-medium text-slate-800">{value}</p>
    </div>
  );
}

function getTutorAction(status: Booking["status"]) {
  switch (status) {
    case "PENDING":
      return "PENDING";

    case "CONFIRMED":
      return "START";

    case "IN_PROGRESS":
      return "COMPLETE";

    default:
      return null;
  }
}
