import { useState } from "react";
import {
  useCreateService,
  useServices,
  useUpdateService,
} from "../../features/services/hooks";
import AppBackground from "../../layouts/AppBackground";
import ServiceCardSkeleton from "../../components/common/ServiceCardSkeleton";
import type {
  Service,
  CreateServicePayload,
  UpdateServicePayload,
} from "../../features/services/types/service.types";

export default function AdminServicesPage() {
  const { data: services = [], isLoading, isError } = useServices();

  const createServiceMutation = useCreateService();
  const updateServiceMutation = useUpdateService();
  const isSubmitting =
    createServiceMutation.isPending || updateServiceMutation.isPending;

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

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
              <StatCard label="Total Services" value={services.length} />
              <StatCard
                label="Active"
                value={services.filter((item) => item.isActive).length}
              />
              <StatCard
                label="Inactive"
                value={services.filter((item) => !item.isActive).length}
              />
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
                    {services.map((service) => (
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
                          <StatusBadge isActive={service.isActive} />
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
                    ))}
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

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-white/70 bg-white/70 p-5 shadow-md shadow-slate-200/40 backdrop-blur-xl">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function StatusBadge({ isActive }: { isActive: boolean }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        isActive
          ? "bg-emerald-100/80 text-emerald-700"
          : "bg-slate-200/70 text-slate-600"
      }`}
    >
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}

function ServiceFormModal({
  service,

  onClose,

  onCreate,

  onUpdate,
  isSubmitting,
}: {
  service: Service | null;

  onClose: () => void;

  onCreate: (payload: CreateServicePayload) => Promise<unknown>;

  onUpdate: (data: {
    serviceId: string;

    payload: UpdateServicePayload;
  }) => Promise<unknown>;
  isSubmitting: boolean;
}) {
  const isEditMode = service !== null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-2xl border border-white/70 bg-white/90 shadow-2xl shadow-slate-900/10 backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {isEditMode ? "Edit Service" : "Create Service"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Configure service information for booking.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100"
          >
            ✕
          </button>
        </div>

        <form
          className="space-y-5 p-5"
          onSubmit={async (event) => {
            event.preventDefault();

            const formData = new FormData(event.currentTarget);

            const payload = {
              code: String(formData.get("code")),
              name: String(formData.get("name")),
              subject: String(formData.get("subject")),
              description: String(formData.get("description") || ""),
              durationMinutes: Number(formData.get("durationMinutes")),
              price: Number(formData.get("price")),
              level: String(formData.get("level")),
              mode: String(formData.get("mode")),
              isActive: formData.get("isActive") === "ACTIVE",
            };

            if (isEditMode) {
              await onUpdate({ serviceId: service.id, payload });
            } else {
              await onCreate(payload);
            }

            onClose();
          }}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Input name="code" label="Code" defaultValue={service?.code} />
            <Input name="name" label="Name" defaultValue={service?.name} />
            <Input
              name="subject"
              label="Subject"
              defaultValue={service?.subject}
            />
            <Input
              name="durationMinutes"
              label="Duration Minutes"
              type="number"
              defaultValue={service?.durationMinutes}
            />
            <Input
              name="price"
              label="Price"
              type="number"
              defaultValue={service?.price}
            />

            <Select
              name="level"
              label="Level"
              defaultValue={service?.level ?? ""}
            >
              <option value="">Select level</option>
              <option value="BEGINNER">Beginner</option>
              <option value="INTERMEDIATE">Intermediate</option>
              <option value="ADVANCED">Advanced</option>
            </Select>

            <Select name="mode" label="Mode" defaultValue={service?.mode ?? ""}>
              <option value="">Select mode</option>
              <option value="ONLINE">Online</option>
              <option value="OFFLINE">Offline</option>
            </Select>

            <Select
              name="isActive"
              label="Status"
              defaultValue={service?.isActive ? "ACTIVE" : "INACTIVE"}
            >
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </Select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              name="description"
              defaultValue={service?.description ?? ""}
              rows={4}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500"
              placeholder="Short description about this service..."
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-xl border border-slate-300 bg-white/70 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-white"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-violet-700"
            >
              {isEditMode ? "Save Changes" : "Create Service"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Input({
  name,
  label,
  type = "text",
  defaultValue,
}: {
  name: string;
  label: string;
  type?: string;
  defaultValue?: string | number;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500"
      />
    </div>
  );
}

function Select({
  name,
  label,
  defaultValue,
  children,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <select
        name={name}
        defaultValue={defaultValue}
        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500"
      >
        {children}
      </select>
    </div>
  );
}
