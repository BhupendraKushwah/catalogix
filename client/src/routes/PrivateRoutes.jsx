import { lazy } from "react";
import { ROLES } from "@/constants/roles.constant";

const AuthHandler = lazy(() => import("../AuthHandler"));
const OwnerDashboard = lazy(() => import("@/pages/owner/Dashboard"));
const ManagerDashboard = lazy(() => import("@/pages/manager/Dashboard"));
const StaffDashboard = lazy(() => import("@/pages/staff/Dashboard"));

const PrivateRoutes = [
  {
    element: <AuthHandler requireAuth />,
    children: [{ path: "/profile", element: <>Profile</> }],
  },

  // OWNER
  {
    element: <AuthHandler requireAuth allowedRoles={[ROLES.OWNER]} />,
    children: [
      { path: "/owner/dashboard", element: <OwnerDashboard /> },
      { path: "/owner/users", element: <>Users</> },
      { path: "/owner/reports", element: <>Reports</> },
    ],
  },

  // OWNER + MANAGER (shared)
  {
    element: (
      <AuthHandler requireAuth allowedRoles={[ROLES.OWNER, ROLES.MANAGER]} />
    ),
    children: [
      { path: "/categories", element: <>Categories</> },
      { path: "/items", element: <>Items</> },
      { path: "/manager/dashboard", element: <ManagerDashboard /> },
    ],
  },

  // STAFF
  {
    element: <AuthHandler requireAuth allowedRoles={[ROLES.STAFF]} />,
    children: [{ path: "/staff/dashboard", element: <StaffDashboard /> }],
  },
];

export default PrivateRoutes;
