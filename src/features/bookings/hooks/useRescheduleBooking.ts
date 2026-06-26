import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from 'sonner'
import { getErrorMessage } from "../../../lib/utils/getErrorMessage";
import { rescheduleApi } from "../api/booking.api";


export const useReschedule = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: rescheduleApi,
        onSuccess: (_, variable) => {
            queryClient.invalidateQueries({
                queryKey: ["reschedule", variable.id],
            });
            queryClient.invalidateQueries({
                queryKey: ["get-bookings"],
            });
            queryClient.invalidateQueries({
                queryKey: ["get-details-booking", variable.id],
            });
            toast.success("Working hours updated successfully");
        },
        onError: (error) => {
            toast.error(getErrorMessage(error) || "Failed to reschedule");
        },
    });
};