import { useQuery } from "@tanstack/react-query";
import { getAvailableSlotsApi } from "../api/availability.api";
import type {  QueryAvailableSlot, AvailableSlot } from "../types/availability.type";

export const useGetAvailableSlots = (query: QueryAvailableSlot) => {
  return useQuery<AvailableSlot[]>({
    queryKey: ["available-slots", query.tutorId, query.date, query.serviceId],
    queryFn: async () => {
      const res = await getAvailableSlotsApi(query);
      return res.data as AvailableSlot[];
    },
    enabled: !!query.tutorId && !!query.date && !!query.serviceId,
    staleTime: 5 * 60 * 1000,
  });
};