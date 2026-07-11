import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateInternalNoteApi } from "../api/booking.api";
import { toast } from 'sonner'
import { getErrorMessage } from "../../../lib/utils/getErrorMessage";

export const useUpdateInternalNote = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateInternalNoteApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["get-all-bookings"],
            });

            queryClient.invalidateQueries({
                queryKey: ["get-tutor-bookings"],
            });
            toast.success("Booking updated successfully");
        },
        onError: (error) => {
            toast.error(getErrorMessage(error) || "Failed to update booking");
        },
    });
};