import { axiosClient } from "../../../lib/api/axiosClient";
import type { BookingBody } from "../types/booking.type";

export const createBookingApi = async (payload: BookingBody, code: string) => {
    const res = await axiosClient.post(`/bookings/${code}` , payload);
    return res.data
}