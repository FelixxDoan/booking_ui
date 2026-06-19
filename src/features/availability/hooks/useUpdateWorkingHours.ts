import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateWorkingHoursApi } from "../api/availability.api";
import { toast } from 'sonner'
import { getErrorMessage } from "../../../lib/utils/getErrorMessage";


export const useUpdateWorkingHours = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateWorkingHoursApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["working-hours"],
            });
            toast.success("Working hours updated successfully");
        },
        onError: (error) => {
            toast.error(getErrorMessage(error) || "Failed to update working hours");
        },
    });
};