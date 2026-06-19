import { useQuery } from "@tanstack/react-query";
import { getBlockSlotsApi } from "../api/availability.api";
import type { BlockedSlots } from "../types/availability.type";

export const useGetBlockedSlots = () => {
  return useQuery<BlockedSlots[]>({
    queryKey: ["blocked-slots"],
    queryFn: async () => {
      const res = await getBlockSlotsApi();
      return res.data;
    },
  });
};