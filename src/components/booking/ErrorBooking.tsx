export default function ErrorBookings() {
  return (
    <section className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-700">
      <p className="font-semibold">Can not load bookings</p>
      <p className="mt-1 text-sm">
        Please check the booking API or try again later.
      </p>
    </section>
  );
}