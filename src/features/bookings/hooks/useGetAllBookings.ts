import { useQuery } from "@tanstack/react-query";
import { getAllBookingsApi } from "../api/booking.api";
import type { Booking, Meta } from "../types/booking.type";

export const useGetAllBookings = ({page, pageSize}: {page: number, pageSize: number}) => {
    return useQuery<{ data: Booking[], meta: Meta }>({
        queryKey: ['get-all-bookings'],
        queryFn: async () => {
            const { data, meta } = await getAllBookingsApi(page, pageSize)

            return { data, meta } 
        }
    })
}