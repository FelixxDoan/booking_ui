export default function AdminAvailabilitySkeleton() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-100 via-violet-100 to-pink-100 px-4 py-8 text-slate-900">
      <div className="mx-auto max-w-7xl">
        {/* Header skeleton */}
        <section className="mb-8 rounded-3xl border border-white/70 bg-white/75 p-6 shadow-2xl shadow-violet-200/50 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4">
              <div className="h-6 w-36 animate-pulse rounded-full bg-violet-100" />
              <div className="h-9 w-80 animate-pulse rounded-2xl bg-white/80" />
              <div className="h-5 w-[520px] max-w-full animate-pulse rounded-xl bg-white/70" />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/70 bg-white/70 px-4 py-3 shadow-sm"
                >
                  <div className="h-4 w-20 animate-pulse rounded-lg bg-violet-100" />
                  <div className="mt-3 h-7 w-12 animate-pulse rounded-xl bg-white" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="space-y-6">
          {/* Working hours skeleton */}
          <section className="rounded-3xl border border-white/70 bg-white/75 p-6 shadow-2xl shadow-violet-200/40 backdrop-blur-xl">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-3">
                <div className="h-7 w-56 animate-pulse rounded-xl bg-white/80" />
                <div className="h-5 w-80 animate-pulse rounded-xl bg-white/70" />
              </div>

              <div className="h-10 w-32 animate-pulse rounded-2xl bg-violet-200" />
            </div>

            <div className="space-y-3">
              {Array.from({ length: 7 }).map((_, index) => (
                <div
                  key={index}
                  className="grid gap-4 rounded-2xl border border-white/70 bg-white/70 p-4 shadow-sm md:grid-cols-[1fr_1fr_1fr_auto]"
                >
                  <div className="space-y-2">
                    <div className="h-5 w-24 animate-pulse rounded-lg bg-slate-100" />
                    <div className="h-4 w-32 animate-pulse rounded-lg bg-slate-100" />
                    <div className="h-4 w-28 animate-pulse rounded-lg bg-slate-100" />
                  </div>

                  <div className="space-y-2">
                    <div className="h-4 w-20 animate-pulse rounded-lg bg-slate-100" />
                    <div className="h-10 w-full animate-pulse rounded-2xl bg-white" />
                  </div>

                  <div className="space-y-2">
                    <div className="h-4 w-20 animate-pulse rounded-lg bg-slate-100" />
                    <div className="h-10 w-full animate-pulse rounded-2xl bg-white" />
                  </div>

                  <div className="flex items-center gap-3 md:justify-end">
                    <div className="h-5 w-5 animate-pulse rounded bg-slate-100" />
                    <div className="h-4 w-12 animate-pulse rounded-lg bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 h-16 animate-pulse rounded-2xl border border-sky-100 bg-sky-50/70" />
          </section>

          {/* Blocked area skeleton */}
          <section className="grid items-start gap-6 xl:grid-cols-[0.85fr_1.15fr]">
            {/* Create block form skeleton */}
            <div className="rounded-3xl border border-white/70 bg-white/75 p-6 shadow-2xl shadow-violet-200/40 backdrop-blur-xl">
              <div className="mb-6 space-y-3">
                <div className="h-7 w-56 animate-pulse rounded-xl bg-white/80" />
                <div className="h-5 w-72 animate-pulse rounded-xl bg-white/70" />
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="h-4 w-16 animate-pulse rounded-lg bg-slate-100" />
                  <div className="h-11 w-full animate-pulse rounded-2xl bg-white" />
                </div>

                <div className="h-16 w-full animate-pulse rounded-2xl border border-violet-100 bg-white/70" />

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <div className="h-4 w-20 animate-pulse rounded-lg bg-slate-100" />
                    <div className="h-11 w-full animate-pulse rounded-2xl bg-white" />
                  </div>

                  <div className="space-y-2">
                    <div className="h-4 w-20 animate-pulse rounded-lg bg-slate-100" />
                    <div className="h-11 w-full animate-pulse rounded-2xl bg-white" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="h-4 w-20 animate-pulse rounded-lg bg-slate-100" />
                  <div className="h-11 w-full animate-pulse rounded-2xl bg-white" />
                </div>

                <div className="space-y-2">
                  <div className="h-4 w-20 animate-pulse rounded-lg bg-slate-100" />
                  <div className="h-24 w-full animate-pulse rounded-2xl bg-white" />
                </div>

                <div className="h-12 w-full animate-pulse rounded-2xl bg-slate-300" />
              </div>
            </div>

            {/* Recent blocked slots skeleton */}
            <div className="rounded-3xl border border-white/70 bg-white/75 p-6 shadow-2xl shadow-violet-200/40 backdrop-blur-xl">
              <div className="mb-5 space-y-3">
                <div className="h-7 w-52 animate-pulse rounded-xl bg-white/80" />
                <div className="h-5 w-72 animate-pulse rounded-xl bg-white/70" />
              </div>

              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, index) => (
                  <article
                    key={index}
                    className="rounded-2xl border border-white/70 bg-white/70 p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-2">
                        <div className="h-5 w-40 animate-pulse rounded-lg bg-slate-100" />
                        <div className="h-4 w-24 animate-pulse rounded-lg bg-slate-100" />
                        <div className="h-4 w-20 animate-pulse rounded-lg bg-slate-100" />
                      </div>

                      <div className="h-7 w-28 animate-pulse rounded-full bg-violet-100" />
                    </div>

                    <div className="mt-4 h-4 w-48 animate-pulse rounded-lg bg-slate-100" />

                    <div className="mt-4 flex gap-2">
                      <div className="h-4 w-24 animate-pulse rounded-lg bg-slate-100" />
                      <div className="h-4 w-4 animate-pulse rounded-lg bg-slate-100" />
                      <div className="h-4 w-28 animate-pulse rounded-lg bg-slate-100" />
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div className="h-4 w-20 animate-pulse rounded-lg bg-slate-100" />

                <div className="flex gap-2">
                  <div className="h-9 w-20 animate-pulse rounded-xl bg-white/80" />
                  <div className="h-9 w-16 animate-pulse rounded-xl bg-white/80" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}