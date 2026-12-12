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

// import ErrorPage from "@/pages/ErrorPage";
// import NotFoundPage from "@/pages/NotFoundPage";

const createAppRouter = (isAuthenticated) => {
  const routes = isAuthenticated ? PrivateRoutes : PublicRoutes;

  return createBrowserRouter([
    {
      errorElement: <>ErrorPage</>,
      children: [
        ...routes,
        {
          path: "*",
          element: (
            <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
          ),
        },
      ],
    },
  ]);
};

const AppRoutes = ({ isAuthenticated }) => {
  const router = useMemo(
    () => createAppRouter(isAuthenticated),
    [isAuthenticated],
  );

  return <RouterProvider router={router} />;
};

const AppRouter = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <Loader />;

  return <AppRoutes isAuthenticated={isAuthenticated} />;
};

export default AppRouter;
