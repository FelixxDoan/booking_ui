import { createBrowserRouter, RouterProvider } from "react-router-dom";

import LoginPage from "../../pages/auth/LoginPage";
import RegisterPage from "../../pages/auth/RegisterPage";

import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";
import PublicRoute from "./PublicRoute";

// import DashboardLayout from "../../layouts/DashboardLayout";

import ServicesPage from "../../pages/student/ServicesPage";
import AdminHomePage from "../../pages/admin/AdminHomePage";
import AdminServicesPage from "../../pages/admin/AdminServicesPage";
import AdminAvailabilityPage from "../../pages/admin/AdminAvailabilityPage";
import UnauthorizedPage from "../../pages/shared/UnauthorizedPage";
import DashboardLayout from "../../layouts/DashboardLayout";
import AdminBookingsPage from "../../pages/admin/AdminBookingsPage";
import MyBookingsPage from "../../pages/student/MyBookingsPage";
import ProfilePage from "../../pages/shared/ProfilePage";
import NewBookingPage from "../../pages/student/NewBookingPage";
import TutorBookingsPage from "../../pages/tutor/TutorBookingsPage";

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
                    path: "/student/my-bookings",
                    element: <MyBookingsPage />,
                  },
                  {
                    path: "/student/profile",
                    element: <ProfilePage />,
                  },
                  {
                    path: "bookings/new",
                    element:<NewBookingPage/>
                  }
                ],
              },

              {
                element: <ProtectedRoute allowedRoles={["TUTOR"]} />,
                children: [
                  {
                    path: "/tutor",
                    element: <ProfilePage />,
                  },
                  {
                    path: "/tutor/bookings",
                    element: <TutorBookingsPage />,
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
