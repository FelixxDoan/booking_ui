import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reassignTutorApi } from "../api/booking.api";
import { toast } from 'sonner'
import { getErrorMessage } from "../../../lib/utils/getErrorMessage";

export const useReassignTutor = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: reassignTutorApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["get-all-bookings"],
            });
            toast.success("Reassgin booking successfully");
        },
        onError: (error) => {
            toast.error(getErrorMessage(error) || "Failed to reassign booking");
        },
    });
};