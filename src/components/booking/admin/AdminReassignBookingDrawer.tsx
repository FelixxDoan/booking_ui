import { ArrowLeft, X } from "lucide-react";
import type { Booking } from "../../../features/bookings/types/booking.type";
import { useReassignTutor } from "../../../features/bookings/hooks/useReassignTutor";
import AdminReassignTutorForm from "./AdminReassignTutorForm";

export default function AdminReassignBookingDrawer({
  booking,
  onClose,
  onBack,
}: {
  booking: Booking;
  onClose: () => void;
  onBack: () => void;
}) {

  const { mutate: reassignBooking, isPending } = useReassignTutor();

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close reassign drawer"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm"
      />

      <aside className="absolute inset-y-0 right-0 flex w-full max-w-3xl flex-col border-l border-white/70 bg-slate-50 shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 bg-white/90 px-5 py-4 backdrop-blur-xl sm:px-6">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-900"
            >
              <ArrowLeft className="size-4" />
              Back to details
            </button>

            <p className="font-mono text-sm font-semibold text-violet-700">
              {booking.code}
            </p>

            <h2 className="mt-2 text-xl font-bold text-slate-900">
              Reassign tutor
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Change tutor for this booking. Current time will be kept unless
              you select another slot.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <AdminReassignTutorForm
            booking={booking}
            isSubmitting={isPending}
            onSubmit={({ tutorId, startTime, endTime }) => {
              reassignBooking(
                {
                  id: booking.id,
                  payload: {
                    tutorId,
                    startTime,
                    endTime,
                  },
                },
                {
                  onSuccess: onClose,
                },
              );
            }}
          />
        </div>
      </aside>
    </div>
  );
}