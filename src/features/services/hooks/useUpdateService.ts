import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateServiceApi } from "../api/service.api.ts";
import type { UpdateServicePayload } from "../types/service.types.ts";
import { toast } from "sonner";
import { getApiErrorMessage } from "../../../lib/api/getApiErrorMessage.ts";

export const useUpdateService = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ serviceId, payload }: { serviceId: string; payload: UpdateServicePayload }) => updateServiceApi(serviceId, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["services"] });
        },
        onError: (error) => {
            toast.error(getApiErrorMessage(error));
        }
    });
}