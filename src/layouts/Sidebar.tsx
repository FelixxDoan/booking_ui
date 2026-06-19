import { NavLink } from "react-router-dom";
import {
  CalendarDays,
  BookOpen,
  Clock,
  LayoutDashboard,
  User,
} from "lucide-react";

import LogoutButton from "../components/common/LogoutButton";
// import { useAuthStore } from "../../features/auth/auth.store";

const navItemsByRole = {
  STUDENT: [
    {
      label: "Services",
      path: "/student",
      icon: BookOpen,
    },
    {
      label: "My Bookings",
      path: "/my-bookings",
      icon: CalendarDays,
    },
    {
      label: "Profile",
      path: "/profile",
      icon: User,
    },
  ],

  TUTOR: [
    {
      label: "Dashboard",
      path: "/tutor",
      icon: LayoutDashboard,
    },
    {
      label: "My Schedule",
      path: "/tutor/bookings",
      icon: CalendarDays,
    },
    {
      label: "Profile",
      path: "/profile",
      icon: User,
    },
  ],

  ADMIN: [
    {
      label: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard,
    },
    {
      label: "Services",
      path: "/admin/services",
      icon: BookOpen,
    },
    {
      label: "Availability",
      path: "/admin/availability",
      icon: Clock,
    },
  ],
};

export default function Sidebar() {
  // Đổi đoạn này theo auth store thật của bạn
  // const { user } = useAuthStore();

  const user = {
    fullName: "Admin User",
    role: "ADMIN",
  };

  const navItems = navItemsByRole[user.role] ?? [];

  return (
    <aside
      className="
    fixed left-6 top-1/2 z-20 hidden
    max-h-[calc(100vh-3rem)] w-72 -translate-y-1/2
    flex-col overflow-y-auto rounded-[28px]
    border border-white/70 bg-white/65 p-4
    shadow-xl backdrop-blur-xl lg:flex
  "
    >
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition-all",
                  isActive
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-200"
                    : "text-slate-600 hover:bg-white/80 hover:text-violet-700",
                ].join(" ")
              }
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-8 border-t border-slate-200/70 pt-4">
        <div className="mb-3 rounded-2xl bg-white/70 px-3 py-3">
          <p className="truncate text-sm font-bold text-slate-900">
            {user.fullName}
          </p>

          <p className="text-xs font-medium text-slate-500">{user.role}</p>
        </div>

        <LogoutButton />
      </div>
    </aside>
  );
}
