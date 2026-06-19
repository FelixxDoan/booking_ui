import { axiosClient } from "../../../lib/api/axiosClient";
import type { QueryAvailableSlot, WorkingHours } from "../types/availability.type";

export const getWorkingHoursApi = async () => {
    const res = await axiosClient.get('/availability/working-hours')
    return res.data
}

export const getBlockSlotsApi = async () => {
    const res = await axiosClient.get('availability/blocked-slots')
    return res.data
}

export const updateWorkingHoursApi = async (payload: { workingHours: WorkingHours[] }) => {
  const res = await axiosClient.patch("/availability/working-hours", payload);
  return res.data;
};


export const getAvailableSlotsApi = async (query: QueryAvailableSlot) => {
    const res = await axiosClient.get(`/availability/`, { params: query });
    return res.data;
};

export const getListTutorBySubjectApi = async (subject: string) => {
    const res = await axiosClient.get(`/availability/tutors?subject=${subject}`);
    return res.data;
}