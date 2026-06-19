import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBookingApi } from "../api/booking.api";
import { toast } from 'sonner'
import { getErrorMessage } from "../../../lib/utils/getErrorMessage";

export const useCreateBooking = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createBookingApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["bookings"],
            });
            toast.success("Booking created successfully");
        },
        onError: (error) => {
            toast.error(getErrorMessage(error) || "Failed to create booking");
        },
    });
};