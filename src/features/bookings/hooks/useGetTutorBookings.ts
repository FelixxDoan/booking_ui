import { useQuery } from "@tanstack/react-query";
import {  getTutorBookingsApi } from "../api/booking.api";
import type { Booking } from "../types/booking.type";

export const useGetTutorBookings = () => {
    return useQuery<Booking[]>({
        queryKey: ['get-tutor-bookings'],
        queryFn: async () => {
            const { data } = await getTutorBookingsApi()
            return data
        }
    })
}