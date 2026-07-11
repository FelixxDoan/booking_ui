import type { CreateServicePayload, Service, UpdateServicePayload } from "../../features/services/types/service.types";
import Input from "./Input";
import Select from "./Select";

export default function ServiceFormModal({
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