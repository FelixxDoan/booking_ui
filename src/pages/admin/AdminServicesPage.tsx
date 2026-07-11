import { useState, useMemo } from "react";
import {
  useCreateService,
  useServices,
  useUpdateService,
} from "../../features/services/hooks";
import AppBackground from "../../layouts/AppBackground";
import ServiceCardSkeleton from "../../components/common/ServiceCardSkeleton";
import type { Service } from "../../features/services/types/service.types";
import ServiceFormModal from "../../components/booking/ServiceFormModal";
import StatusBadgeAdmin from "../../components/booking/StatusBadgeAdmin";
import StatCard from "../../components/booking/StatCard";

export default function AdminServicesPage() {
  const { data: services = [], isLoading, isError } = useServices();

  const createServiceMutation = useCreateService();
  const updateServiceMutation = useUpdateService();
  const isSubmitting =
    createServiceMutation.isPending || updateServiceMutation.isPending;

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [filters, setFilters] = useState({
    level: "all",
    mode: "all",
    duration: "all",
    status: "all",
  });

  const levelOptions = useMemo(
    () =>
      Array.from(
        new Set(services.map((item) => item.level).filter(Boolean)),
      ).sort(),
    [services],
  );

  const modeOptions = useMemo(
    () =>
      Array.from(
        new Set(services.map((item) => item.mode).filter(Boolean)),
      ).sort(),
    [services],
  );

  const durationOptions = useMemo(
    () =>
      Array.from(new Set(services.map((item) => item.durationMinutes))).sort(
        (a, b) => Number(a) - Number(b),
      ),
    [services],
  );

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchLevel =
        filters.level === "all" || service.level === filters.level;

      const matchMode = filters.mode === "all" || service.mode === filters.mode;

      const matchDuration =
        filters.duration === "all" ||
        String(service.durationMinutes) === filters.duration;

      const matchStatus =
        filters.status === "all" ||
        (filters.status === "active" && service.isActive) ||
        (filters.status === "inactive" && !service.isActive);

      return matchLevel && matchMode && matchDuration && matchStatus;
    });
  }, [services, filters]);

  const resetFilters = () => {
    setFilters({
      level: "all",
      mode: "all",
      duration: "all",
      status: "all",
    });
  };

  const openCreateForm = () => {
    setEditingService(null);
    setIsFormOpen(true);
  };

  const openEditForm = (service: Service) => {
    setEditingService(service);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingService(null);
  };

  return (
    <AppBackground>
      <div className="mx-auto max-w-7xl space-y-6 p-6">
        <header className="flex flex-col gap-4 rounded-2xl border border-white/70 bg-white/75 p-6 shadow-lg shadow-slate-200/40 backdrop-blur-xl md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Admin Panel</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              Service Management
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              View, create, and update tutoring services used in booking flows.
            </p>
          </div>

          <button
            onClick={openCreateForm}
            className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-violet-700"
          >
            + Create Service
          </button>
        </header>

        {isLoading ? (
          <ServiceCardSkeleton count={3} />
        ) : isError ? (
          <div className="rounded-3xl border border-rose-200 bg-rose-50/80 p-6 text-sm text-rose-700 shadow-xl shadow-rose-100/50 backdrop-blur-xl">
            Could not load services. Please try again.
          </div>
        ) : services.length === 0 ? (
          <div className="rounded-3xl border border-white/70 bg-white/70 p-6 text-center shadow-xl shadow-violet-200/40 backdrop-blur-xl">
            <p className="text-sm font-semibold text-slate-800">
              No services yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Create your first tutoring service to start booking.
            </p>
          </div>
        ) : (
          <div>
            <section className="mb-6 grid gap-4 md:grid-cols-3">
              <StatCard
                label="Total Services"
                value={filteredServices.length}
              />

              <StatCard
                label="Active"
                value={filteredServices.filter((item) => item.isActive).length}
              />

              <StatCard
                label="Inactive"
                value={filteredServices.filter((item) => !item.isActive).length}
              />
            </section>

            <section className="mb-6 rounded-2xl border border-white/70 bg-white/75 p-5 shadow-lg shadow-slate-200/40 backdrop-blur-xl">
              <div className="grid gap-4 md:grid-cols-5">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-500">
                    Level
                  </label>
                  <select
                    value={filters.level}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, level: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
                  >
                    <option value="all">All levels</option>
                    {levelOptions.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-500">
                    Mode
                  </label>
                  <select
                    value={filters.mode}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, mode: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
                  >
                    <option value="all">All modes</option>
                    {modeOptions.map((mode) => (
                      <option key={mode} value={mode}>
                        {mode}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-500">
                    Duration
                  </label>
                  <select
                    value={filters.duration}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        duration: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
                  >
                    <option value="all">All durations</option>
                    {durationOptions.map((duration) => (
                      <option key={duration} value={String(duration)}>
                        {duration} min
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-500">
                    Status
                  </label>
                  <select
                    value={filters.status}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        status: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
                  >
                    <option value="all">All statuses</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={resetFilters}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-500">
                Showing {filteredServices.length} of {services.length} services
              </p>
            </section>

            <section className="overflow-hidden rounded-2xl border border-white/70 bg-white/75 shadow-lg shadow-slate-200/40 backdrop-blur-xl">
              <div className="border-b border-slate-200 p-5">
                <h2 className="text-lg font-semibold text-slate-900">
                  Services List
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] text-left text-sm">
                  <thead className="bg-white/60 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-3">Code</th>
                      <th className="px-5 py-3">Name</th>
                      <th className="px-5 py-3">Subject</th>
                      <th className="px-5 py-3">Level</th>
                      <th className="px-5 py-3">Mode</th>
                      <th className="px-5 py-3">Duration</th>
                      <th className="px-5 py-3">Price</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredServices.length === 0 ? (
                      <tr>
                        <td
                          colSpan={9}
                          className="px-5 py-10 text-center text-sm text-slate-500"
                        >
                          No services match the selected filters.
                        </td>
                      </tr>
                    ) : (
                      filteredServices.map((service) => (
                        <tr key={service.id} className="hover:bg-violet-50/60">
                          <td className="px-5 py-4 font-mono text-xs text-slate-600">
                            {service.code}
                          </td>
                          <td className="px-5 py-4 font-medium text-slate-900">
                            {service.name}
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            {service.subject}
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            {service.level}
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            {service.mode}
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            {service.durationMinutes} min
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            {Number(service.price).toLocaleString("vi-VN")}đ
                          </td>
                          <td className="px-5 py-4">
                            <StatusBadgeAdmin isActive={service.isActive} />
                          </td>
                          <td className="px-5 py-4 text-right">
                            <button
                              onClick={() => openEditForm(service)}
                              className="rounded-lg border border-violet-200 bg-violet-50/60 px-3 py-1.5 text-xs font-semibold text-violet-700 hover:bg-violet-100"
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </div>

      {isFormOpen && (
        <ServiceFormModal
          service={editingService}
          onClose={closeForm}
          onCreate={createServiceMutation.mutateAsync}
          onUpdate={updateServiceMutation.mutateAsync}
          isSubmitting={isSubmitting}
        />
      )}
    </AppBackground>
  );
}
