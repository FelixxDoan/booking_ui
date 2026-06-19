import { useQuery } from "@tanstack/react-query";
import { getWorkingHoursApi } from "../api/availability.api";
import type { WorkingHours } from "../types/availability.type";

export const useGetWorkingHours = () => {
    return useQuery<WorkingHours[]>({
        queryKey: ["working-hours"],
        queryFn: async () => {
            const res = await getWorkingHoursApi();
            return res.data;
        },
    });
};