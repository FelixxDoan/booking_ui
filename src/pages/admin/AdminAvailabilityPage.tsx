import { useEffect, useState } from "react";

import AdminAvailabilitySkeleton from "../../components/common/AdminAvailabilitySkeleton";
import { useGetBlockedSlots } from "../../features/availability/hooks/useGetBlockedSlots";
import { useGetWorkingHours } from "../../features/availability/hooks/useGetWorkingHours";

import { WEEKDAY_LABELS } from "../../features/availability/types/availability.type";
import { useUpdateWorkingHours } from "../../features/availability/hooks/useUpdateWorkingHours";

export default function AdminAvailabilityPage() {
  const {
    data: workingHours = [],
    isLoading: workingHoursLoading,
    isError: workingHoursError,
    refetch: workingHoursRefetch,
  } = useGetWorkingHours();

  const [workingHourForm, setWorkingHourForm] = useState<typeof workingHours>(
    [],
  );

  useEffect(() => {
    setWorkingHourForm(workingHours);
  }, [workingHours]);

  const { mutate, isPending: updatePending } = useUpdateWorkingHours();

  const handleSaveChanges = () => {
    mutate({ workingHours: workingHourForm });
  };

  const activeDay = workingHourForm.filter(
    (weekday) => weekday.isActive,
  ).length;

  const {
    data: blockedSlots = [],
    isLoading: blockedSlotsLoading,
    isError: blockedSlotsError,
    refetch: blockedSlotsRefetch,
  } = useGetBlockedSlots();
  const blockeSlot = blockedSlots.length;

  const isLoading = workingHoursLoading || blockedSlotsLoading || updatePending;

  if (isLoading) {
    return <AdminAvailabilitySkeleton />;
  }

  const isError = workingHoursError || blockedSlotsError;

  if (isError) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-sky-100 via-violet-100 to-pink-100 px-4 py-8">
        <section className="mx-auto max-w-xl rounded-3xl border border-white/70 bg-white/75 p-8 text-center shadow-2xl shadow-violet-200/50 backdrop-blur-xl">
          <p className="text-sm font-medium text-violet-700">
            Something went wrong
          </p>

          <h1 className="mt-3 text-2xl font-semibold text-slate-950">
            Failed to load availability data
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Please refresh the page or try again.
          </p>

          <button
            type="button"
            onClick={() => {
              workingHoursRefetch();
              blockedSlotsRefetch();
            }}
            className="mt-6 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white"
          >
            Try again
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-100 via-violet-100 to-pink-100 px-4 py-8 text-slate-900">
      <div className="mx-auto max-w-7xl">
        <section className="mb-8 overflow-hidden rounded-3xl border border-white/70 bg-white/75 p-6 shadow-2xl shadow-violet-200/50 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-3 inline-flex rounded-full border border-violet-200 bg-violet-50/80 px-3 py-1 text-xs font-medium text-violet-700">
                Admin Availability
              </p>

              <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
                Manage teaching availability
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Configure weekly working hours and block unavailable periods so
                students only see valid booking slots.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/70 bg-white/70 px-4 py-3 shadow-sm">
                <p className="text-xs font-medium text-slate-500">
                  Active days
                </p>
                <p className="mt-1 text-2xl font-semibold text-slate-950">
                  {activeDay}
                </p>
              </div>

              <div className="rounded-2xl border border-white/70 bg-white/70 px-4 py-3 shadow-sm">
                <p className="text-xs font-medium text-slate-500">
                  Blocked slots
                </p>
                <p className="mt-1 text-2xl font-semibold text-slate-950">
                  {blockeSlot}
                </p>
              </div>

              <div className="rounded-2xl border border-white/70 bg-white/70 px-4 py-3 shadow-sm">
                <p className="text-xs font-medium text-slate-500">Timezone</p>
                <p className="mt-1 text-sm font-semibold text-slate-950">
                  Asia/Ho_Chi_Minh
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="space-y-6">
          <section className="rounded-3xl border border-white/70 bg-white/75 p-6 shadow-2xl shadow-violet-200/40 backdrop-blur-xl">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-slate-950">
                  Weekly working hours
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Set the default opening window for each weekday.
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleSaveChanges()}
                className="inline-flex items-center justify-center rounded-2xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-300/50 transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-violet-300"
              >
                Save changes
              </button>
            </div>

            <div className="space-y-3">
              {workingHourForm.map((item) => {
                const isWeekend =
                  item.weekday === "SATURDAY" || item.weekday === "SUNDAY";

                return (
                  <div
                    key={item.id}
                    className="grid gap-4 rounded-2xl border border-white/70 bg-white/70 p-4 shadow-sm md:grid-cols-[1fr_1fr_1fr_auto]"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-950">
                        {WEEKDAY_LABELS[item.weekday]}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {item.isActive
                          ? isWeekend
                            ? "Weekend teaching day"
                            : "Regular teaching day"
                          : "Inactive day"}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {item.timezone}
                      </p>
                    </div>

                    <label className="block">
                      <span className="mb-1 block text-xs font-medium text-slate-500">
                        Start time
                      </span>
                      <input
                        type="time"
                        value={item.startTime}
                        disabled={!item.isActive}
                        onChange={(event) => {
                          setWorkingHourForm((prev) =>
                            prev.map((weekday) =>
                              weekday.id === item.id
                                ? { ...weekday, startTime: event.target.value }
                                : weekday,
                            ),
                          );
                        }}
                        className="w-full rounded-2xl border border-violet-100 bg-white/80 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-xs font-medium text-slate-500">
                        End time
                      </span>
                      <input
                        type="time"
                        value={item.endTime}
                        disabled={!item.isActive}
                        onChange={(event) => {
                          setWorkingHourForm((prev) =>
                            prev.map((weekday) =>
                              weekday.id === item.id
                                ? { ...weekday, endTime: event.target.value }
                                : weekday,
                            ),
                          );
                        }}
                        className="w-full rounded-2xl border border-violet-100 bg-white/80 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
                      />
                    </label>

                    <label className="flex items-center gap-3 md:justify-end">
                      <input
                        type="checkbox"
                        checked={item.isActive}
                        onChange={(event) => {
                          setWorkingHourForm((prev) =>
                            prev.map((weekday) =>
                              weekday.id === item.id
                                ? { ...weekday, isActive: event.target.checked }
                                : weekday,
                            ),
                          );
                        }}
                        className="h-5 w-5 rounded border-violet-200 text-violet-600 focus:ring-violet-300"
                      />
                      <span className="text-sm font-medium text-slate-700">
                        Active
                      </span>
                    </label>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-sky-100 bg-sky-50/70 p-4 text-sm leading-6 text-sky-800">
              Tip: keep this form simple first. Later, wire it to{" "}
              <span className="font-semibold">GET /admin/working-hours</span>{" "}
              and{" "}
              <span className="font-semibold">PATCH /admin/working-hours</span>.
            </div>
          </section>

          <aside className="grid items-start gap-6 xl:grid-cols-[0.85fr_1.15fr]">
            <section className="rounded-3xl border border-white/70 bg-white/75 p-6 shadow-2xl shadow-violet-200/40 backdrop-blur-xl">
              <div className="mb-5">
                <h2 className="text-xl font-semibold tracking-tight text-slate-950">
                  Recent blocked slots
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Quick preview of unavailable periods.
                </p>
              </div>

              <div className="space-y-3">
                {blockedSlots.map((slot) => {
                  const isFullDay = !slot.startTime && !slot.endTime;
                  const timeLabel = isFullDay
                    ? "Full day"
                    : `${slot.startTime ?? "--:--"} - ${slot.endTime ?? "--:--"}`;

                  const scopeLabel = slot.tutorId ? "Tutor specific" : "Global";

                  return (
                    <article
                      key={slot.id}
                      className="rounded-2xl border border-white/70 bg-white/70 p-4 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-slate-950">
                            {slot.date}
                          </p>

                          <p className="mt-1 text-sm text-slate-500">
                            {timeLabel}
                          </p>

                          {slot.tutorId && (
                            <p className="mt-1 text-xs text-slate-400">
                              Tutor ID: {slot.tutorId}
                            </p>
                          )}
                        </div>

                        <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                          {scopeLabel}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {slot.reason || "No reason provided"}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-400">
                        <span>Created by: {slot.createdBy}</span>
                        <span>•</span>
                        <span>
                          Updated:{" "}
                          {new Date(slot.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="rounded-3xl border border-white/70 bg-white/75 p-6 shadow-2xl shadow-violet-200/40 backdrop-blur-xl">
              <div className="rounded-3xl border border-white/70 bg-white/75 p-6 shadow-2xl shadow-violet-200/40 backdrop-blur-xl">
                <h2 className="text-xl font-semibold tracking-tight text-slate-950">
                  Create blocked period
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Block a full day or only a specific time range.
                </p>
              </div>

              <form className="space-y-4">
                <label className="block">
                  <span className="mb-1 block text-sm font-medium text-slate-700">
                    Date
                  </span>
                  <input
                    type="date"
                    className="w-full rounded-2xl border border-violet-100 bg-white/80 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
                  />
                </label>

                <label className="flex items-center gap-3 rounded-2xl border border-violet-100 bg-white/70 px-4 py-3">
                  <input
                    type="checkbox"
                    className="h-5 w-5 rounded border-violet-200 text-violet-600 focus:ring-violet-300"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-slate-800">
                      Full-day block
                    </span>
                    <span className="block text-xs text-slate-500">
                      No bookings allowed for the selected date.
                    </span>
                  </span>
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="mb-1 block text-sm font-medium text-slate-700">
                      Start time
                    </span>
                    <input
                      type="time"
                      className="w-full rounded-2xl border border-violet-100 bg-white/80 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-sm font-medium text-slate-700">
                      End time
                    </span>
                    <input
                      type="time"
                      className="w-full rounded-2xl border border-violet-100 bg-white/80 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1 block text-sm font-medium text-slate-700">
                    Tutor ID
                  </span>
                  <input
                    type="text"
                    placeholder="Leave empty for global block"
                    className="w-full rounded-2xl border border-violet-100 bg-white/80 px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-sm font-medium text-slate-700">
                    Reason
                  </span>
                  <textarea
                    rows={4}
                    placeholder="Example: Tutor unavailable, public holiday..."
                    className="w-full resize-none rounded-2xl border border-violet-100 bg-white/80 px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
                  />
                </label>

                <button
                  type="button"
                  className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-300/60 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
                >
                  Create blocked slot
                </button>
              </form>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
