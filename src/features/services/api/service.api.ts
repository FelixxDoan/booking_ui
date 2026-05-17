import { axiosClient } from "../../../lib/api/axiosClient";
import type { CreateServicePayload, UpdateServicePayload } from "../types/service.types";

export const getServicesApi = async () => {
  const res = await axiosClient.get("/services");
  return res.data;
}

export const createServiceApi = async (serviceData: CreateServicePayload) => {
  const res = await axiosClient.post("/services", serviceData);
  return res.data;
}

export const updateServiceApi = async (serviceId: string, serviceData: UpdateServicePayload
) => {
  const res = await axiosClient.patch(`/services/${serviceId}`, serviceData);
  return res.data;
}

export const deleteServiceApi = async (serviceId: string) => {
  const res = await axiosClient.delete(`/services/${serviceId}`);
  return res.data;
} 