import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";

export default function RoleRoute() {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  switch (user.role) {
    case "STUDENT":
      return <Navigate to="/student" replace />;

    case "TUTOR":
      return <Navigate to="/tutor" replace />;

    case "ADMIN":
      return <Navigate to="/admin" replace />;

    default:
      return <Navigate to="/unauthorized" replace />;
  }
}