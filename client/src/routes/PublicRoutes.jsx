import { lazy } from "react";

const AuthHandler = lazy(() => import("../AuthHandler"));
const AuthPage = lazy(() => import("@/components/auth/AuthPage"));

/** @type {import("react-router-dom").RouteObject[]} */
const PublicRoutes = [
  {
    element: <AuthHandler requireAuth={false} />,
    children: [
      { path: "/login", element: <AuthPage /> },
      { path: "/signup", element: <AuthPage /> },
      { path: "/forgot-password", element: <AuthPage /> },
    ],
  },
];

export default PublicRoutes;
