export default function LoadingBookings() {
  return (
    <section className="rounded-2xl border border-white/70 bg-white/75 p-6 shadow-lg shadow-slate-200/40 backdrop-blur-xl">
      <div className="space-y-4">
        <div className="h-5 w-40 animate-pulse rounded-full bg-slate-200" />
        <div className="h-20 animate-pulse rounded-2xl bg-slate-100" />
        <div className="h-20 animate-pulse rounded-2xl bg-slate-100" />
        <div className="h-20 animate-pulse rounded-2xl bg-slate-100" />
      </div>
    </section>
  );
}