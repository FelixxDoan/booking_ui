// src/layouts/AuthLayout.tsx

import type { PropsWithChildren } from "react";
import AppBackground from "./AppBackground";

type AuthLayoutProps = PropsWithChildren<{
  title: string;
  description: string;
}>;

export default function AuthLayout({
  title,
  description,
  children,
}: AuthLayoutProps) {
  return (
    <AppBackground>
      <div className="flex min-h-screen items-center justify-center px-4">
        <section className="w-full max-w-md rounded-3xl border border-white/70 bg-white/75 p-8 shadow-2xl shadow-violet-200/50 backdrop-blur-xl">
          <div className="mb-8">
            <p className="mb-3 inline-flex rounded-full border border-violet-200 bg-violet-50/80 px-3 py-1 text-xs font-medium text-violet-700">
              Tutor Booking
            </p>

            <h1 className="text-2xl font-semibold tracking-tight text-slate-950">
              {title}
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {description}
            </p>
          </div>

          {children}
        </section>
      </div>
    </AppBackground>
  );
}