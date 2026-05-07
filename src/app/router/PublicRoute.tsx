import { Outlet } from "react-router-dom";
import { getAuthToken } from "../../features/auth/utils/tokenStorage";
import { useAuthStore } from "../store/auth.store";
import RoleRoute from "./RoleRoute";

export default function PublicRoute() {
  const token = getAuthToken();
  const user = useAuthStore((s) => s.user);
  const isLoading = useAuthStore((s) => s.isLoading);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (token && user) {
    return <RoleRoute />
  }

  return <Outlet />;
}