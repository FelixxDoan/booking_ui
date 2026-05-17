import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createServiceApi } from "../api/service.api.ts";
import type { CreateServicePayload } from "../types/service.types.ts";

import { toast } from "sonner";
import { getApiErrorMessage } from "../../../lib/api/getApiErrorMessage.ts";

export const useCreateService = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload:CreateServicePayload) => createServiceApi(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["services"] });
        },
        onError: (error) => {
            toast.error(getApiErrorMessage(error));
        }
    });
}