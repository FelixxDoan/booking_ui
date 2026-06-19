import type { PropsWithChildren } from "react";

export default function AppBackground({ children }: PropsWithChildren) {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-sky-100 via-violet-100 to-pink-100 text-slate-900">
      <div className="pointer-events-none fixed -left-24 top-20 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />

      <div className="pointer-events-none fixed right-0 top-10 h-80 w-80 rounded-full bg-violet-300/30 blur-3xl" />

      <div className="pointer-events-none fixed bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-pink-300/30 blur-3xl" />

        {children}
    </main>
  );
}