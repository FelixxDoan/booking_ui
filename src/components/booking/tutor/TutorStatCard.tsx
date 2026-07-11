import type { CalendarDays } from "lucide-react";

export default function TutorStatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: number;
  icon: typeof CalendarDays;
}) {
  return (
    <div className="rounded-2xl border border-white/70 bg-white/75 p-5 shadow-lg shadow-slate-200/40 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
        </div>

        <div className="flex size-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
          <Icon className="size-5" />
        </div>
      </div>
    </div>
  );
}