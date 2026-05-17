import {  useQuery} from "@tanstack/react-query";
import {  getServicesApi } from "../api/service.api.ts";
import type {  Service } from "../types/service.types.ts";

export const useServices = () => {
    return useQuery<Service[]>({
        queryKey: ["services"],
        queryFn: async () => {
            const res = await getServicesApi();
            return res.data;
        },
    });
}