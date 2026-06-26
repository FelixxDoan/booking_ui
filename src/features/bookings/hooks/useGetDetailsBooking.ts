import { useQuery } from "@tanstack/react-query";
import { getDetailsBookingApi } from "../api/booking.api";
import type { Booking } from "../types/booking.type";

export const useGetDetailsBooking = (id: string) => {
    return useQuery<Booking>({
        queryKey: ['get-details-booking', id],
        queryFn: async () => {
            const { data } = await getDetailsBookingApi(id)
            return data || {}
        },
        enabled: !!id
    })
}