import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import { useMemo } from "react";

import useAuth from "@/context/auth/useAuth";
import PublicRoutes from "./PublicRoutes";
import PrivateRoutes from "./PrivateRoutes";
import Loader from "@/components/common/Loader";
import { RouterErrorBoundary } from "@/ErrorBoundary";
import { ROLE_HOME } from "@/constants/roles.constant";

const createAppRouter = (isAuthenticated, user) => {
  const routes = isAuthenticated ? PrivateRoutes : PublicRoutes;

  return createBrowserRouter([
    {
      errorElement: <RouterErrorBoundary />,
      children: [
        ...routes,
        {
          path: "*",
          element: (
            <Navigate
              to={isAuthenticated ? ROLE_HOME[user?.role] : "/login"}
              replace
            />
          ),
        },
      ],
    },
  ]);
};

const AppRoutes = ({ isAuthenticated, user }) => {
  const router = useMemo(
    () => createAppRouter(isAuthenticated, user),
    [isAuthenticated, user?.role],
  );

  return <RouterProvider router={router} />;
};

const AppRouter = () => {
  const { isAuthenticated, loading, user } = useAuth();

  if (loading) return <Loader />;

  return <AppRoutes isAuthenticated={isAuthenticated} user={user} />;
};

export default AppRouter;
