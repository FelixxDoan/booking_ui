// src/components/common/ServiceCardSkeleton.tsx

type ServiceCardSkeletonProps = {
  count?: number;
};

export default function ServiceCardSkeleton({
  count = 6,
}: ServiceCardSkeletonProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-xl shadow-violet-200/40 backdrop-blur-xl"
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="h-5 w-40 animate-pulse rounded-full bg-slate-200/80" />
              <div className="h-4 w-24 animate-pulse rounded-full bg-slate-200/60" />
            </div>

            <div className="h-8 w-20 animate-pulse rounded-full bg-violet-100/80" />
          </div>

          <div className="space-y-3">
            <div className="h-4 w-full animate-pulse rounded-full bg-slate-200/70" />
            <div className="h-4 w-5/6 animate-pulse rounded-full bg-slate-200/60" />
            <div className="h-4 w-2/3 animate-pulse rounded-full bg-slate-200/60" />
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="h-5 w-24 animate-pulse rounded-full bg-slate-200/70" />
            <div className="h-10 w-28 animate-pulse rounded-xl bg-violet-100/80" />
          </div>
        </div>
      ))}
    </div>
  );
}