
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../app/store/auth.store";

export default function LogoutButton() {
  const navigate = useNavigate();
  const logout = useAuthStore((s) =>s.logout)

  const handleLogout = () => {
    logout()

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold text-slate-500 transition-all hover:bg-rose-50 hover:text-rose-600"
    >
      <LogOut className="h-4 w-4" />
      <span>Logout</span>
    </button>
  );
}