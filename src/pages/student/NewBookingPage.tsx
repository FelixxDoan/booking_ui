import { useLocation } from "react-router-dom";
import { useCreateBooking } from "../../features/bookings/hooks/useCreateBooking";
import StudentBookingSlotForm from "../../components/booking/student/StudentBookingSlotForm";

export default function NewBookingPage() {
  const location = useLocation();

  const { serviceId, subject, date, name, duration, code } = location.state;

  const { mutate: createBooking, isPending } = useCreateBooking();

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <StudentBookingSlotForm
        serviceName={name}
        serviceId={serviceId}
        subject={subject}
        date={date}
        duration={duration}
        isSubmitting={isPending}
        onSubmit={({ tutorId, startTime, endTime, note }) => {
          createBooking({
            code,
            payload: {
              serviceId,
              tutorId,
              bookingDate: date,
              startTime,
              endTime,
              studentNote: note,
            },
          });
        }}
      />
    </div>
  );
}