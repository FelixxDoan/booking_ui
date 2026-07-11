type BookingDetailCardProps = {
  serviceName: string;
  subject: string;
  date: string;
  duration: number;

  currentTutorName?: string | null;
  currentSlot?: {
    startTime: string;
    endTime: string;
  } | null;

  studentName?: string;
  status?: string;
  studentNote?: string | null;
};

export default function BookingDetailCard({
  serviceName,
  subject,
  date,
  duration,
  currentTutorName,
  currentSlot,
  studentName,
  status,
  studentNote,
}: BookingDetailCardProps) {
  const formattedDate = date.split("T")[0];

  return (
    <div className="rounded-3xl border border-white/70 bg-white/75 p-6 shadow-xl shadow-violet-200/30 backdrop-blur-xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-slate-950">
          Booking Detail
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Review booking information before assigning tutor.
        </p>
      </div>

      <div className="space-y-4">
        {studentName && (
          <div className="rounded-2xl bg-white/70 p-4">
            <p className="text-xs font-medium text-slate-400">Student</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              {studentName}
            </p>
          </div>
        )}

        <div className="rounded-2xl bg-white/70 p-4">
          <p className="text-xs font-medium text-slate-400">Service</p>
          <p className="mt-1 text-sm font-semibold text-slate-800">
            {serviceName}
          </p>
        </div>

        <div className="rounded-2xl bg-white/70 p-4">
          <p className="text-xs font-medium text-slate-400">Subject</p>
          <p className="mt-1 text-sm font-semibold text-slate-800">
            {subject}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white/70 p-4">
            <p className="text-xs font-medium text-slate-400">Date</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              {formattedDate}
            </p>
          </div>

          <div className="rounded-2xl bg-white/70 p-4">
            <p className="text-xs font-medium text-slate-400">Duration</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              {duration} minutes
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white/70 p-4">
          <p className="text-xs font-medium text-slate-400">Current Tutor</p>
          <p className="mt-1 text-sm font-semibold text-slate-800">
            {currentTutorName || "Not assigned yet"}
          </p>
        </div>

        <div className="rounded-2xl bg-white/70 p-4">
          <p className="text-xs font-medium text-slate-400">Current Slot</p>
          <p className="mt-1 text-sm font-semibold text-slate-800">
            {currentSlot
              ? `${currentSlot.startTime} - ${currentSlot.endTime}`
              : "No slot selected"}
          </p>
        </div>

        {status && (
          <div className="rounded-2xl bg-white/70 p-4">
            <p className="text-xs font-medium text-slate-400">Status</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              {status}
            </p>
          </div>
        )}

        {studentNote && (
          <div className="rounded-2xl bg-white/70 p-4">
            <p className="text-xs font-medium text-slate-400">Student Note</p>
            <p className="mt-1 text-sm text-slate-700">{studentNote}</p>
          </div>
        )}
      </div>
    </div>
  );
}