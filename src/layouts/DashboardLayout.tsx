import { Outlet } from "react-router-dom";
import AppBackground from "./AppBackground";
import Sidebar from "./Sidebar";
export default function DashboardLayout() {
  return (
    <AppBackground>
      <Sidebar />
      <section className="relative z-10 min-h-screen p-4 lg:ml-[19.5rem] lg:p-6">
        <Outlet />
      </section>
    </AppBackground>
  );
}
