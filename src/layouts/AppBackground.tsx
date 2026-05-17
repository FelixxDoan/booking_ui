// src/layouts/AppBackground.tsx

import type { PropsWithChildren } from "react";

export default function AppBackground({ children }: PropsWithChildren) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-100 via-violet-100 to-pink-100 text-slate-900">
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-10 h-80 w-80 rounded-full bg-violet-300/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-pink-300/30 blur-3xl" />

      <div className="relative z-10 min-h-screen">{children}</div>
    </main>
  );
}