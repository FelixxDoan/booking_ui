import type { BookingStatus } from "../../features/bookings/types/booking.type";
import { STATUS_META } from "../../features/bookings/types/booking.type";

export default function StatusBadge({ status }: { status: BookingStatus }) {
  const meta = STATUS_META[status];

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${meta.badge}`}
    >
      {meta.label}
    </span>
  );
}