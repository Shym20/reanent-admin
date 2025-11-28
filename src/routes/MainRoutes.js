import { lazy } from "react";
// project imports
import MainLayout from "layout/MainLayout";
import Loadable from "ui-component/Loadable";
import ProtectedRoute from "./ProtectedRoute";
import ViewFeedbacks from "views/utilities/student/view-feedbacks";
import PropertyDetails from "views/utilities/properties/property-detail";
import UserDetails from "views/utilities/users/user-detail";
// dashboard routing
const AdminDashboard = Loadable(
  lazy(() => import("views/admin-dashboard/Default/index"))
);
const Dashboard = Loadable(lazy(() => import("views/dashboard/Default/index")));

// component route
const Admins = Loadable(lazy(() => import("views/utilities/admin/index")));
const AddEditAdmin = Loadable(
  lazy(() => import("views/utilities/admin/add-admin"))
);

// course route
const Users = Loadable(lazy(() => import("views/utilities/users/index")));
const UserTime = Loadable(
  lazy(() => import("views/utilities/users/user-time.js"))
);
// section route
const Properties = Loadable(lazy(() => import("views/utilities/properties/index")));
const AddEditUnit = Loadable(
  lazy(() => import("views/utilities/properties/add-unit.js"))
);

// Lecture route
const Reports = Loadable(lazy(() => import("views/utilities/report/index")));
const AddEditLecture = Loadable(
  lazy(() => import("views/utilities/report/add-lecture.js"))
);


// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: "/",
  element: <MainLayout />,

  children: [
    // ================= PROTECTED ROUTES ==================
    {
      element: <ProtectedRoute allowedRoles={["user", "admin"]} />,
      children: [
        {
          path: "dashboard",
          element: <Dashboard />,
        },
        {
          path: "admin-dashboard",
          element: <AdminDashboard />,
        },

        // Admin routes (you can later restrict only admin)
        {
          path: "admins-list",
          element: <Admins />,
        },
        {
          path: "add-admin",
          element: <AddEditAdmin />,
        },
        {
          path: "edit-admin/:id",
          element: <AddEditAdmin />,
        },

        // User routes
        {
          path: "user-list",
          element: <Users />,
        },
         {
          path: "dashboard/user/:id",
          element: <UserDetails />,
        },
        {
          path: "user-time",
          element: <UserTime />,
        },

        // Properties routes
        {
          path: "property-list",
          element: <Properties />,
        },
        {
          path: "dashboard/property/:id",
          element: <PropertyDetails />,
        },
        {
          path: "edit-unit/:id",
          element: <AddEditUnit />,
        },

        // Reports
        {
          path: "report-list",
          element: <Reports />,
        }
      ]
    },

    // ================= PUBLIC ROUTES ==================
    // (Login, Register etc should be here)
  ],
};


export default MainRoutes;
