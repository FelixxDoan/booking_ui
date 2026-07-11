import { useState } from "react";
import { toast } from "sonner";
import type { Booking } from "../../../features/bookings/types/booking.type";
import { useGetAssignAvailableTutors } from "../../../features/availability/hooks/userGetAssignAvailableTutors";

type AdminReassignTutorFormProps = {
  booking: Booking;
  isSubmitting: boolean;

  onSubmit: (payload: {
    tutorId: number;
    startTime: string;
    endTime: string;
  }) => void;
};

export default function AdminReassignTutorForm({
  booking,
  isSubmitting,
  onSubmit,
}: AdminReassignTutorFormProps) {
  const [tutorId, setTutorId] = useState(booking.tutorId);

  const bookingDate = booking.bookingDate.split("T")[0];
  // TODO: tự nối API lấy danh sách tutor ở đây
  const { data: tutors = [] } = useGetAssignAvailableTutors({
    subject: booking.service.subject,
    tutorId,
    startTime: booking.startTime,
    endTime: booking.endTime,
    bookingDate,
  });

  const hasAvailableTutors = tutors.length > 0;

  const isSubmitDisabled = isSubmitting || !hasAvailableTutors || !tutorId;

  const handleSubmit = () => {
    if (!tutorId) {
      toast.error("Please select a tutor");
      return;
    }

    onSubmit({
      tutorId: Number(tutorId),
      startTime: booking.startTime,
      endTime: booking.endTime,
    });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Current booking
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs text-slate-400">Service</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {booking.service.name}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">Subject</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {booking.service.subject}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">Current date</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {booking.bookingDate.split("T")[0]}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">Current time</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {booking.startTime} - {booking.endTime}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          New assignment
        </p>

        <div className="mt-5 space-y-5">
          <div>
            <label className="text-sm font-semibold text-slate-700">
              New tutor
            </label>

            <select
              value={tutorId}
              onChange={(e) => {
                setTutorId(Number(e.target.value));
              }}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
            >
              <option value="">Select tutor</option>

              {tutors.map((tutor) => (
                <option key={tutor.user.id} value={tutor.user.id}>
                  {tutor.user.fullName}
                </option>
              ))}
            </select>

            {tutors.length === 0 && (
              <p className="mt-2 text-xs text-amber-600">
                Tutor list is empty. Connect your admin tutor API here.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitDisabled}
          className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting
            ? "Reassigning..."
            : !hasAvailableTutors
              ? "No tutor available"
              : "Reassign tutor"}
        </button>
      </div>
    </div>
  );
}
