import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "../../pages/auth/LoginPage";
import RegisterPage from "../../pages/auth/RegisterPage";
import ProtectedRoute from "./ProtectedRoute";
import StudentHomePage from "../../pages/student/StudentHomePage";
import TutorHomePage from "../../pages/tutor/TutorHomePage";
import AdminHomePage from "../../pages/admin/AdminHomePage";
import UnauthorizedPage from "../../pages/shared/UnauthorizedPage";
import RoleRoute from "./RoleRoute";
import PublicRoute from "./PublicRoute";

const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <RoleRoute />,
      },
    ],
  },

  {
    element: <ProtectedRoute allowedRoles={["STUDENT"]} />,
    children: [
      {
        path: "/student",
        element: <StudentHomePage />,
      },
    ],
  },

  {
    element: <ProtectedRoute allowedRoles={["TUTOR"]} />,
    children: [
      {
        path: "/tutor",
        element: <TutorHomePage />,
      },
    ],
  },

  {
    element: <ProtectedRoute allowedRoles={["ADMIN"]} />,
    children: [
      {
        path: "/admin",
        element: <AdminHomePage />,
      },
    ],
  },

  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },

  {
    path: "/unauthorized",
    element: <UnauthorizedPage />,
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
