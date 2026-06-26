import { axiosClient } from "../../../lib/api/axiosClient";
import type { BookingBody, RescheduleInput } from "../types/booking.type";

export const createBookingApi = async (payload: BookingBody, code: string) => {
    const res = await axiosClient.post(`/bookings/${code}`, payload);
    return res.data
}


export const getDetailsBookingApi = async (id: string) => {
    const res = await axiosClient.get(`/bookings/${id}`)
    return res.data
}

export const getBookingsApi = async () => {
    const res = await axiosClient.get('/bookings/my-bookings')
    return res.data
}

export const cancelBookingApi = async ({ id, cancelReason }: { id: string, cancelReason: string }) => {
    const res = await axiosClient.patch(`/bookings/${id}/cancel`, { cancelReason })
    return res.data
}

export const rescheduleApi = async ({ rescheduleInput, id }: { rescheduleInput: RescheduleInput, id: string }) => {
    const res = await axiosClient.patch(`/bookings/${id}/reschedule`, { rescheduleInput })
    return res.data
}
