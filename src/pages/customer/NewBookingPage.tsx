import { useState } from "react";
import { useLocation } from "react-router-dom";
import { toast } from "sonner";

import { useGetTutorBySubject } from "../../features/availability/hooks/useGetTutorBySubject";
import { useGetAvailableSlots } from "../../features/availability/hooks/useGetAvailableSlots";
import { useCreateBooking } from "../../features/bookings/hooks/useCreateBooking";

// helper: split 2 columns
const chunkArray = <T,>(arr: T[], size: number): T[][] => {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};

export default function NewBookingPage() {
  const location = useLocation();
  const { serviceId, subject, date, name, duration, code } = location.state;

  const [tutorId, setTutorId] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<{
    startTime: string;
    endTime: string;
  } | null>(null);

  const { data: tutors } = useGetTutorBySubject({ subject });

  // ✅ React Query auto fetch + cache
  const { data: timeRange = [] } = useGetAvailableSlots({
    date,
    serviceId,
    tutorId,
  });

  const { mutate: createBooking, isPending } = useCreateBooking();

  const rows = chunkArray(timeRange, 2);

  const clearSelectedSlot = () => {
    setSelectedSlot(null);
    setNotes("");
    setTutorId("");
  };

  const handleConfirmBooking = () => {
    if (!selectedSlot) {
      toast.error("Please select a time slot");
      return;
    }

    console.log("Booking confirmed with details:", {
      serviceId,
      tutorId,
      date,
      startTime: selectedSlot.startTime,
      endTime: selectedSlot.endTime,
      notes,
    });

    createBooking(
      {
        serviceId,
        tutorId: Number(tutorId),
        bookingDate: date,
        startTime: selectedSlot.startTime,
        endTime: selectedSlot.endTime,
        studentNote: notes,
      },
      code,
    );
    clearSelectedSlot();
  };

  return (
      <div className="flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-5xl rounded-3xl border border-white/70 bg-white/75 p-8 shadow-2xl shadow-violet-200/40 backdrop-blur-xl">
          {/* HEADER */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-slate-950">
              Book a Tutoring Session
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Select tutor and view available time slots
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* LEFT */}
            <div className="space-y-6">
              <div className="rounded-2xl bg-white/60 p-5">
                <h2 className="text-sm font-semibold">Subject: {name}</h2>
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
                  onChange={(e) => setTutorId(e.target.value)}
                >
                  <option value="">Any Tutor</option>
                  {tutors?.map((tutor) => (
                    <option key={tutor.user.id} value={tutor.user.id}>
                      {tutor.user.fullName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="rounded-2xl bg-white/60 p-5">
                <h2 className="mb-3 text-sm font-semibold">Notes</h2>
                <p className="text-sm text-slate-500">
                  Please note that the selected time slot is subject to
                  availability.
                </p>
                <input
                  type="text"
                  placeholder="Any specific topics or questions?"
                  className="mt-2 w-full rounded-xl border bg-white px-3 py-2 text-sm"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <button
                className="
                  w-full rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white
                  shadow-sm transition hover:bg-violet-700
                "
                onClick={handleConfirmBooking}
                disabled={isPending}
              >
                Confirm Booking
              </button>
            </div>

            {/* RIGHT */}
            <div className="rounded-2xl bg-white/60 p-5">
              <h2 className="mb-4 text-sm font-semibold">
                Available Time Slots
              </h2>

              {!tutorId ? (
                <p className="text-sm text-slate-500">
                  Please select a tutor to view slots
                </p>
              ) : rows.length > 0 ? (
                <div className="space-y-3">
                  {rows.map((row, rowIndex) => (
                    <div key={rowIndex} className="grid grid-cols-2 gap-3">
                      {row.map((slot, index) => {
                        const isSelected =
                          selectedSlot?.startTime === slot.startTime &&
                          selectedSlot?.endTime === slot.endTime;
                        return (
                          <button
                            key={index}
                            className={`
                                rounded-xl border bg-white py-2 text-sm shadow-sm transition
                                ${
                                  isSelected
                                    ? "bg-violet-50 text-violet-700 border-violet-300"
                                    : "text-slate-700 hover:bg-violet-50 hover:text-violet-700"
                                }
                              `}
                            onClick={() =>
                              setSelectedSlot({
                                startTime: slot.startTime,
                                endTime: slot.endTime,
                              })
                            }
                          >
                            {slot.startTime} - {slot.endTime}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">No available slots</p>
              )}
            </div>
          </div>
        </div>
      </div>
  );
}
