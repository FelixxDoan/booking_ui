import { useMemo, useState } from "react";
import { chunkArray } from "../../lib/utils/chumk";
import { toast } from "sonner";
import { useGetAssignAvailableTutors } from "../../features/availability/hooks/userGetAssignAvailableTutors";

type TimeSlot = {
  startTime: string;
  endTime: string;
};

type AssignAvailableTutor = {
  tutorId: number;
  fullName: string;
  availableSlots: TimeSlot[];
};

type TutorSlotPickerFormProps = {
  mode: "create" | "reassign";

  title: string;
  description: string;

  serviceName: string;
  serviceId: string;
  subject: string;
  date: string;
  duration: number;

  initialTutorId?: string;
  initialSlot?: TimeSlot | null;

  noteLabel: string;
  notePlaceholder: string;

  submitLabel: string;
  isSubmitting: boolean;

  onSubmit: (payload: {
    tutorId: number;
    startTime: string;
    endTime: string;
    note?: string;
  }) => void;
};

export default function TutorSlotPickerForm({
  title,
  description,
  serviceName,
  serviceId,
  subject,
  date,
  duration,
  initialTutorId = "",
  initialSlot = null,
  noteLabel,
  notePlaceholder,
  submitLabel,
  isSubmitting,
  onSubmit,
}: TutorSlotPickerFormProps) {
  const [tutorId, setTutorId] = useState(initialTutorId);
  const [note, setNote] = useState("");
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(
    initialSlot
  );

  const normalizedDate = date.split("T")[0];

  const { data: assignAvailableTutors = [] } = useGetAssignAvailableTutors({
    subject,
    tutorId,
    startTime,
    endTime,
    bookingDate,
  }) as { data: AssignAvailableTutor[] };

  const selectedTutor = useMemo(() => {
    return assignAvailableTutors.find(
      (tutor) => String(tutor.tutorId) === tutorId
    );
  }, [assignAvailableTutors, tutorId]);

  const timeRange = selectedTutor?.availableSlots ?? [];

  const rows = chunkArray(timeRange, 2);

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
        <h1 className="text-2xl font-semibold text-slate-950">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">{description}</p>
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

              {assignAvailableTutors.map((tutor) => (
                <option key={tutor.tutorId} value={tutor.tutorId}>
                  {tutor.fullName}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-2xl bg-white/60 p-5">
            <h2 className="mb-3 text-sm font-semibold">{noteLabel}</h2>

            <input
              type="text"
              placeholder={notePlaceholder}
              className="mt-2 w-full rounded-xl border bg-white px-3 py-2 text-sm"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <button
            className="w-full rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Processing..." : submitLabel}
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
                        className={`
                          rounded-xl border py-2 text-sm shadow-sm transition
                          ${
                            isSelected
                              ? "border-violet-300 bg-violet-50 text-violet-700"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-violet-50 hover:text-violet-700"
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
            <p className="text-sm text-slate-500">
              This tutor has no available slots
            </p>
          )}
        </div>
      </div>
    </div>
  );
}