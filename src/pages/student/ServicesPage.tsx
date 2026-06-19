// src/pages/student/ServicesPage.tsx

import { useNavigate } from "react-router-dom";
import { useServices } from "../../features/services/hooks/useServices";
import { useState } from "react";

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<any | null>(null);
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<string>("");
  const closeModal = () => {
    setOpen(false);
    setDate("");
    setSelectedService(null);
  };

  const navigate = useNavigate();

  const { data: services, isLoading, isError } = useServices();
  const formatSubject = (subject: string) => {
    const map: Record<string, string> = {
      MATHEMATICS: "Math",
      ENGLISH: "English",
      COMPUTER_SCIENCE: "Computer Science",
      GENERAL: "General",
    };

    return map[subject] ?? subject;
  };

  const formatMode = (mode: string) => {
    const map: Record<string, string> = {
      ONLINE: "Online",
      OFFLINE: "In person",
      HYBRID: "Hybrid",
    };

    return map[mode] ?? mode;
  };

  const formatLevel = (level: string) => {
    const map: Record<string, string> = {
      BEGINNER: "Beginner friendly",
      INTERMEDIATE: "Intermediate",
      ADVANCED: "Advanced",
    };

    return map[level] ?? level;
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`;

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (remainingMinutes === 0) return `${hours}h`;

    return `${hours}h ${remainingMinutes}m`;
  };

  const formatPrice = (price: string) => {
    const value = Number(price);

    if (value === 0) return "Free";

    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(value);
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <p className="mb-3 inline-flex rounded-full border border-violet-200 bg-white/60 px-3 py-1 text-xs font-medium text-violet-700 backdrop-blur">
          Learning catalog
        </p>

        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
          Choose your lesson
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Browse available tutoring services and pick a lesson that fits your
          learning goal.
        </p>
      </div>

      {isLoading && (
        <div className="rounded-3xl border border-white/70 bg-white/70 p-6 text-sm text-slate-500 shadow-xl shadow-violet-200/40 backdrop-blur-xl">
          Loading services...
        </div>
      )}

      {isError && (
        <div className="rounded-3xl border border-rose-200 bg-rose-50/80 p-6 text-sm text-rose-700 shadow-xl shadow-rose-100/50 backdrop-blur-xl">
          Could not load services. Please try again.
        </div>
      )}

      {!isLoading && !isError && services?.length === 0 && (
        <div className="rounded-3xl border border-white/70 bg-white/70 p-6 text-sm text-slate-500 shadow-xl shadow-violet-200/40 backdrop-blur-xl">
          No services available yet.
        </div>
      )}

      {!isLoading && !isError && services && services.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="rounded-3xl border border-white/70 bg-white/65 p-5 shadow-lg shadow-violet-100/50 backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/80 hover:shadow-xl hover:shadow-violet-100/70"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-violet-500">
                    {formatSubject(service.subject)}
                  </p>

                  <h2 className="mt-2 text-lg font-semibold leading-7 text-indigo-950">
                    {service.name}
                  </h2>
                </div>

                <span className="shrink-0 rounded-full bg-sky-50/90 px-3 py-1 text-xs font-semibold text-sky-700">
                  {formatMode(service.mode)}
                </span>
              </div>

              <p className="min-h-12 text-sm leading-6 text-slate-600">
                {service.description ||
                  "A guided lesson designed to support your learning goals."}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl border border-violet-100/70 bg-violet-50/50 p-3">
                  <p className="text-xs text-slate-500">Lesson time</p>
                  <p className="mt-1 font-semibold text-indigo-900">
                    {formatDuration(service.durationMinutes)}
                  </p>
                </div>

                <div className="rounded-2xl border border-pink-100/70 bg-pink-50/50 p-3">
                  <p className="text-xs text-slate-500">Tuition</p>
                  <p className="mt-1 font-semibold text-indigo-900">
                    {formatPrice(service.price)}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-500">
                  {formatLevel(service.level)}
                </span>
                <button
                  onClick={() => {
                    setSelectedService(service);
                    setOpen(true);
                  }}
                  className="rounded-2xl bg-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:bg-violet-400"
                >
                  Choose lesson
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="text-lg font-semibold text-slate-900">
              Choose date
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Select a date for {selectedService?.name}
            </p>

            <input
              type="date"
              className="mt-4 w-full rounded-xl border p-2"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={closeModal}
                className="rounded-xl px-4 py-2 text-sm text-slate-600"
              >
                Cancel
              </button>

              <button
                disabled={!date}
                onClick={() => {
                  navigate("/bookings/new", {
                    state: {
                      serviceId: selectedService.id,
                      subject: selectedService.subject,
                      name: selectedService.name,
                      duration: selectedService.durationMinutes,
                      date,
                      code: selectedService.code,
                    },
                  });
                }}
                className="rounded-xl bg-violet-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
