import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useGetTutorBySubject } from "../../../features/availability/hooks/useGetTutorBySubject";
import type { TutorBySubject } from "../../../features/availability/types/availability.type";
import { useGetAvailableSlots } from "../../../features/availability/hooks/useGetAvailableSlots";
import { chunkArray } from "../../../lib/utils/chumk";

type TimeSlot = {
  startTime: string;
  endTime: string;
};

type TutorOption = {
  id?: number;
  tutorId?: number;
  fullName: string;
};

type StudentBookingSlotFormProps = {
  serviceName: string;
  serviceId: string;
  subject: string;
  date: string;
  duration: number;

  isSubmitting: boolean;

  onSubmit: (payload: {
    tutorId: number;
    startTime: string;
    endTime: string;
    note?: string;
  }) => void;
};

export default function StudentBookingSlotForm({
  serviceName,
  serviceId,
  subject,
  date,
  duration,
  isSubmitting,
  onSubmit,
}: StudentBookingSlotFormProps) {
  const [tutorId, setTutorId] = useState("");
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [note, setNote] = useState("");

  const normalizedDate = date.split("T")[0];

  const { data: tutors = [] } = useGetTutorBySubject({
    subject,
  }) as { data: TutorBySubject[] };

  const { data: availableSlots = [] } = useGetAvailableSlots({
    date: normalizedDate,
    serviceId,
    tutorId,
  }) as { data: TimeSlot[] };

  const selectedTutor = useMemo(() => {
    return tutors.find((tutor) => {
      const id = tutor.user.id;
      return String(id) === tutorId;
    });
  }, [tutors, tutorId]);

  const rows = chunkArray(availableSlots, 2);

  const handleSubmit = () => {
    if (!tutorId) {
      toast.error("Please select a tutor");
      return;
    }

    if (!selectedSlot) {
      toast.error("Please select a time slot");
      return;
    }

    onSubmit({
      tutorId: Number(tutorId),
      startTime: selectedSlot.startTime,
      endTime: selectedSlot.endTime,
      note,
    });
  };

  return (
    <div className="w-full max-w-5xl rounded-3xl border border-white/70 bg-white/75 p-8 shadow-2xl shadow-violet-200/40 backdrop-blur-xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-950">
          Book a Tutoring Session
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Select tutor and view available time slots
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-2xl bg-white/60 p-5">
            <h2 className="text-sm font-semibold">Subject: {serviceName}</h2>
          </div>

          <div className="rounded-2xl bg-white/60 p-5">
            <h2 className="text-sm font-semibold">
              Duration: {duration} minutes
            </h2>
          </div>

          <div className="rounded-2xl bg-white/60 p-5">
            <h2 className="mb-3 text-sm font-semibold">Tutor</h2>

            <select
              className="w-full rounded-xl bg-white px-3 py-2 text-sm"
              value={tutorId}
              onChange={(e) => {
                setTutorId(e.target.value);
                setSelectedSlot(null);
              }}
            >
              <option value="">Select tutor</option>

              {tutors.map((tutor) => {
                const id = tutor.user.id;

                return (
                  <option key={id} value={id}>
                    {tutor.user.fullName}
                  </option>
                );
              })}
            </select>

            {selectedTutor && (
              <p className="mt-2 text-xs text-slate-500">
                Selected: {selectedTutor.user.fullName}
              </p>
            )}
          </div>

          <div className="rounded-2xl bg-white/60 p-5">
            <h2 className="mb-3 text-sm font-semibold">Notes</h2>

            <input
              type="text"
              placeholder="Any specific topics or questions?"
              className="mt-2 w-full rounded-xl border bg-white px-3 py-2 text-sm"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="w-full rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Processing..." : "Confirm Booking"}
          </button>
        </div>

        <div className="rounded-2xl bg-white/60 p-5">
          <h2 className="mb-4 text-sm font-semibold">Available Time Slots</h2>

          {!tutorId ? (
            <p className="text-sm text-slate-500">
              Please select a tutor to view slots
            </p>
          ) : rows.length > 0 ? (
            <div className="space-y-3">
              {rows.map((row, rowIndex) => (
                <div key={rowIndex} className="grid grid-cols-2 gap-3">
                  {row.map((slot) => {
                    const isSelected =
                      selectedSlot?.startTime === slot.startTime &&
                      selectedSlot?.endTime === slot.endTime;

                    return (
                      <button
                        key={`${slot.startTime}-${slot.endTime}`}
                        type="button"
                        className={`
                          rounded-xl border py-2 text-sm shadow-sm transition
                          ${
                            isSelected
                              ? "border-violet-300 bg-violet-50 text-violet-700"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-violet-50 hover:text-violet-700"
                          }
                        `}
                        onClick={() => setSelectedSlot(slot)}
                      >
                        {slot.startTime} - {slot.endTime}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              This tutor has no available slots
            </p>
          )}
        </div>
      </div>
    </div>
  );
}