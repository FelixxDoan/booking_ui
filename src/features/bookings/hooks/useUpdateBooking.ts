import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBookingApi } from "../api/booking.api";
import { toast } from 'sonner'
import { getErrorMessage } from "../../../lib/utils/getErrorMessage";

export const useUpdateBooking = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateBookingApi,
        onSuccess: () => {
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