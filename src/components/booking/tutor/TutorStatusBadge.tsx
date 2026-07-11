import { CalendarCheck, CheckCircle2, CircleAlert, Clock3, PlayCircle, XCircle } from "lucide-react";
import type { BookingStatus } from "../../../features/bookings/types/booking.type";

function getStatusMeta(status: BookingStatus) {
  const map: Record<
    BookingStatus,
    {
      label: string;
      className: string;
      icon: typeof Clock3;
    }
  > = {
    PENDING: {
      label: "Pending",
      className: "bg-amber-50 text-amber-700 ring-amber-100",
      icon: Clock3,
    },
    CONFIRMED: {
      label: "Confirmed",
      className: "bg-sky-50 text-sky-700 ring-sky-100",
      icon: CalendarCheck,
    },
    IN_PROGRESS: {
      label: "In progress",
      className: "bg-violet-50 text-violet-700 ring-violet-100",
      icon: PlayCircle,
    },
    COMPLETED: {
      label: "Completed",
      className: "bg-emerald-50 text-emerald-700 ring-emerald-100",
      icon: CheckCircle2,
    },
    CANCELLED: {
      label: "Cancelled",
      className: "bg-rose-50 text-rose-700 ring-rose-100",
      icon: XCircle,
    },
    NO_SHOW: {
      label: "No show",
      className: "bg-slate-100 text-slate-700 ring-slate-200",
      icon: CircleAlert,
    },
  };

  return map[status];
}

export default function TutorStatusBadge({ status }: { status: BookingStatus }) {
  const meta = getStatusMeta(status);
  const Icon = meta.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${meta.className}`}
    >
      <Icon className="size-3.5" />
      {meta.label}
    </span>
  );
}