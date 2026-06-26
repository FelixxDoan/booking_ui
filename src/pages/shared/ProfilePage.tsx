// src/pages/shared/ProfilePage.tsx

import {
  BadgeCheck,
  CalendarDays,
  Mail,
  PenLine,
  UserRound,
} from "lucide-react";

import AppBackground from "../../layouts/AppBackground";
import { useAuthStore } from "../../app/store/auth.store";

type UserRole = "STUDENT" | "TUTOR" | "ADMIN";
type UserStatus = "ACTIVE" | "INACTIVE" | "BANNED";

export default function ProfilePage() {
  // Sau này thay mockUser bằng auth user:
  const { user } = useAuthStore()

  return (
    <AppBackground>
      <div className="mx-auto min-h-screen w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/75 shadow-xl shadow-slate-200/60 backdrop-blur-xl">
          <div className="relative bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 px-6 py-8 text-white sm:px-8">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
            <div className="absolute bottom-0 left-1/3 h-24 w-24 rounded-full bg-pink-300/20 blur-2xl" />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-5">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 ring-1 ring-white/40">
                  <UserRound className="h-10 w-10" />
                </div>

                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                      {user.fullName}
                    </h1>

                    <StatusBadge status={user.status} />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-sm text-white/85">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-4 w-4" />
                      {user.email}
                    </span>

                  </div>
                </div>
              </div>

              <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-semibold text-violet-700 shadow-sm transition hover:bg-violet-50">
                <PenLine className="h-4 w-4" />
                Edit profile
              </button>
            </div>
          </div>

          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-6">
              <SectionCard
                title="Account information"
                description="Basic information used for authentication and role-based access."
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <InfoItem label="Full name" value={user.fullName} />
                  <InfoItem label="Email" value={user.email} />

                  <InfoItem label="Status" value={formatStatus(user.status)} />
                  <InfoItem label="User ID" value={`#${user.id}`} />
                  <InfoItem
                    label="Last updated"
                    value={user.updatedAt || "Not available"}
                  />
                </div>
              </SectionCard>

            </div>

            <aside className="space-y-6">
              <SectionCard title="Profile summary">
                <div className="space-y-4">

                  <SummaryItem
                    icon={<BadgeCheck className="h-5 w-5" />}
                    label="Account status"
                    value={formatStatus(user.status)}
                  />

                  <SummaryItem
                    icon={<CalendarDays className="h-5 w-5" />}
                    label="Member since"
                    value={user.createdAt || "Not available"}
                  />
                </div>
              </SectionCard>
            </aside>
          </div>
        </div>
      </div>
    </AppBackground>
  );
}

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        {description && (
          <p className="mt-1 text-sm leading-6 text-slate-500">
            {description}
          </p>
        )}
      </div>

      {children}
    </section>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-slate-800">{value}</p>
    </div>
  );
}

function SummaryItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-violet-600 shadow-sm">
        {icon}
      </div>

      <div>
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className="text-sm font-semibold text-slate-800">{value}</p>
      </div>
    </div>
  );
}

function ActionButton({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button className="flex w-full items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700">
      {icon}
      {children}
    </button>
  );
}

function StudentStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-violet-50 to-sky-50 p-4">
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </div>
  );
}

function TagGroup({
  label,
  items,
  emptyText,
}: {
  label: string;
  items: string[];
  emptyText: string;
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-slate-500">{label}</p>

      {items.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <span
              key={item}
              className="rounded-full bg-violet-50 px-3 py-1 text-sm font-medium text-violet-700"
            >
              {item}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-400">{emptyText}</p>
      )}
    </div>
  );
}

function EmptyState({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-violet-600 shadow-sm">
        {icon}
      </div>

      <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: UserStatus }) {
  const className =
    status === "ACTIVE"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
      : status === "INACTIVE"
        ? "bg-amber-50 text-amber-700 ring-amber-200"
        : "bg-rose-50 text-rose-700 ring-rose-200";

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${className}`}
    >
      {formatStatus(status)}
    </span>
  );
}

function formatRole(role: UserRole) {
  const roleMap: Record<UserRole, string> = {
    STUDENT: "Student",
    TUTOR: "Tutor",
    ADMIN: "Admin",
  };

  return roleMap[role];
}

function formatStatus(status: UserStatus) {
  const statusMap: Record<UserStatus, string> = {
    ACTIVE: "Active",
    INACTIVE: "Inactive",
    BANNED: "Banned",
  };

  return statusMap[status];
}