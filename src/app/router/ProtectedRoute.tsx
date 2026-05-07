// src/app/router/ProtectedRoute.tsx

import { Navigate, Outlet } from "react-router-dom";
import { getAuthToken } from "../../features/auth/utils/tokenStorage";
import { useAuthStore } from "../store/auth.store";
import type { Role } from "../../features/auth/types/auth.types";


type ProtectedRouteProps = {
  allowedRoles?: Role[];
};

export default function ProtectedRoute({allowedRoles}: ProtectedRouteProps) {
  const token = getAuthToken();
  const user = useAuthStore((s) => s.user);
   const isLoading = useAuthStore((s) => s.isLoading);

  console.log("ProtectedRoute:", {
  token,
  user,
  allowedRoles,
});

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if(isLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
