import { axiosClient } from "../../../lib/api/axiosClient";
import type { BookingBody, BookingStatusUpdateBody, RescheduleInput } from "../types/booking.type";

export type CreateBookingPayload = {
  code: string;
  payload: BookingBody;
};

export const createBookingApi = async ({
  code,
  payload,
}: CreateBookingPayload) => {
  const res = await axiosClient.post(`/bookings/${code}`, payload);
  return res.data;
};

export const getDetailsBookingApi = async (id: string) => {
    const res = await axiosClient.get(`/bookings/${id}`)
    return res.data
}

export const getBookingsApi = async () => {
    const res = await axiosClient.get('/bookings/my-bookings')
    return res.data
}

export const getTutorBookingsApi = async () => {
    const res = await axiosClient.get('tutor/bookings')
    return res.data
}

export const updateBookingApi = async ({ id, payload }: { id: string, payload: BookingStatusUpdateBody }) => {
    const res = await axiosClient.patch(`/bookings/${id}/status`, { payload })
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

export const getAllBookingsApi = async (page: number = 1, pageSize: number = 10) => {
    const res = await axiosClient.get(`/bookings/?page=${page}&pageSize=${pageSize}`)
    return res.data
}

type ReassignPayload = {
    tutorId: number,
      startTime: string,
      endTime:string
}

export const reassignTutorApi = async ({id, payload}:{id: string, payload:ReassignPayload}) => {
    const res = await axiosClient.patch(`bookings/admin/bookings/${id}/reassign`, { payload })
    return res.data
}

export const updateInternalNoteApi = async ({id, internalNote}:{id: string, internalNote:string}) => {
    const res = await axiosClient.patch(`/bookings/${id}/internal-note`, { internalNote })
    return res.data
}