import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from 'sonner'
import { getErrorMessage } from "../../../lib/utils/getErrorMessage";
import { cancelBookingApi } from "../api/booking.api";


export const useCancelBooking = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: cancelBookingApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["cancel-booking"],
            });
            toast.success("Cancel booking successfully");
        },
        onError: (error) => {
            toast.error(getErrorMessage(error) || "Failed to cancel booking");
        },
    });
};