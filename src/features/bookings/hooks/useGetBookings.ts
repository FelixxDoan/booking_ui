import { useQuery } from "@tanstack/react-query";
import { getBookingsApi } from "../api/booking.api";
import type { Booking } from "../types/booking.type";

export const useGetBooking = () => {
    return useQuery<Booking[]>({
        queryKey: ['get-bookings'],
        queryFn: async () => {
            const { data } = await getBookingsApi()
            return data ?? []
        }
    })
}