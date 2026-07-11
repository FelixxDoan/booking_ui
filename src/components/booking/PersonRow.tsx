import { UserRound } from "lucide-react";
import type { BookingUserUI } from "../../features/bookings/types/booking.type";

type PersonRowProps = {
  label: string;
  person?: BookingUserUI | null;
};

export default function PersonRow({ label, person }: PersonRowProps) {
  return (
    <div className="flex items-center gap-3 p-4">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700">
        <UserRound className="size-4" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-400">{label}</p>

        {person ? (
          <>
            <p className="mt-0.5 font-semibold text-slate-800">
              {person.fullName}
            </p>
            <p className="mt-0.5 truncate text-xs text-slate-500">
              {person.email}
            </p>
          </>
        ) : (
          <p className="mt-0.5 text-sm font-semibold text-amber-600">
            Not assigned yet
          </p>
        )}
      </div>
    </div>
  );
}