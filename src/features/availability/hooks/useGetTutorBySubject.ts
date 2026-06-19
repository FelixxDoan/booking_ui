import { useQuery } from "@tanstack/react-query";
import { getListTutorBySubjectApi } from "../api/availability.api";
import type { TutorBySubject } from "../types/availability.type";

export const useGetTutorBySubject = (query: { subject: string }) => {
  return useQuery<TutorBySubject[]>({
    queryKey: ["tutorsBySubject", query.subject],
    queryFn: async () => {
      const res = await getListTutorBySubjectApi(query.subject);
      return res.data;
    },
  });
};