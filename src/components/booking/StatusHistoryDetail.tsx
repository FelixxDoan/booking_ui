import { ChevronRight } from "lucide-react";
import StatusBadge from "./StatusBage";
import type { BookingStatusHistoryUI } from "../../features/bookings/types/booking.type";
import { formatDateTime } from "../../lib/utils/booking";


export default function StatusHistoryDetail({ history }: { history: BookingStatusHistoryUI }) {
  return (
    <div className="h-fit rounded-2xl border border-violet-200 bg-white p-4 shadow-sm shadow-violet-100/60">
      <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">
        Status detail
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {history.fromStatus ? (
          <StatusBadge status={history.fromStatus} />
        ) : (
          <span className="text-xs font-medium text-slate-400">Created</span>
        )}
        <ChevronRight className="size-4 text-slate-300" />
        <StatusBadge status={history.toStatus} />
      </div>

      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="text-xs text-slate-400">Changed by</dt>
          <dd className="mt-1 font-medium text-slate-700">
            {history.changedBy?.fullName ?? "System"}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-400">Changed at</dt>
          <dd className="mt-1 font-medium text-slate-700">
            {formatDateTime(history.createdAt)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-400">Note</dt>
          <dd className="mt-1 leading-6 text-slate-700">
            {history.reason || "No note was provided for this status change."}
          </dd>
        </div>
      </dl>
    </div>
  );
}