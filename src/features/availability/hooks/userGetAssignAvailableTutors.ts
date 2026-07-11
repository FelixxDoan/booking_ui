import { useQuery } from "@tanstack/react-query";
import { getAssignAvailableTutorsApi } from "../api/availability.api";
import type { TutorBySubject } from "../types/availability.type";

export const useGetAssignAvailableTutors = ({
    subject,
    tutorId,
    startTime,
    endTime,
    bookingDate
} : {
     subject: string,
        tutorId: number,
        startTime: string,
        endTime: string,
        bookingDate: string
}) => {
  return useQuery<TutorBySubject[]>({
    queryKey: ["assign-available-tutors", subject, bookingDate],
    queryFn: async () => {
      const res = await getAssignAvailableTutorsApi({ subject,
    tutorId,
    startTime,
    endTime,
    bookingDate});
      return res.data
    },
  });
};