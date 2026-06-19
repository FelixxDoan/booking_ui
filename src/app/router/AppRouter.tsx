import { createBrowserRouter, RouterProvider } from "react-router-dom";

import LoginPage from "../../pages/auth/LoginPage";
import RegisterPage from "../../pages/auth/RegisterPage";

import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";
import PublicRoute from "./PublicRoute";

// import DashboardLayout from "../../layouts/DashboardLayout";

import ServicesPage from "../../pages/student/ServicesPage";
import TutorHomePage from "../../pages/tutor/TutorHomePage";
import AdminHomePage from "../../pages/admin/AdminHomePage";
import AdminServicesPage from "../../pages/admin/AdminServicesPage";
import AdminAvailabilityPage from "../../pages/admin/AdminAvailabilityPage";
import UnauthorizedPage from "../../pages/shared/UnauthorizedPage";
import NewBookingPage from "../../pages/customer/NewBookingPage";
import DashboardLayout from "../../layouts/DashboardLayout";
import AdminBookingsPage from "../../pages/admin/AdminBookingsPage";

const router = createBrowserRouter([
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
    element: <ProtectedRoute />,
    children: [
      {
        // element: <DashboardLayout />,
        children: [
          {
            path: "/",
            element: <RoleRoute />,
          },

          {
            element: <DashboardLayout />,
            children: [
              {
                element: <ProtectedRoute allowedRoles={["STUDENT"]} />,
                children: [
                  {
                    path: "/student",
                    element: <ServicesPage />,
                  },
                  {
                    path: "/bookings/new",
                    element: <NewBookingPage />,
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
                  {
                    path: "/admin/services",
                    element: <AdminServicesPage />,
                  },
                  {
                    path: "/admin/availability",
                    element: <AdminAvailabilityPage />,
                  },
                  {
                    path: "/admin/bookings",
                    element: <AdminBookingsPage />,
                  },
                ],
              },
            ],
          },
        ],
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
