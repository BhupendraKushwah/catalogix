import AuthHandler from "../AuthHandler";
import AuthPage from "../components/auth/AuthPage";

/** @type {import("react-router-dom").RouteObject[]} */
const PublicRoutes = [
  {
    element: <AuthHandler requireAuth={false} />,
    children: [
      { path: "/login", element: <AuthPage /> },
      { path: "/signup", element: <AuthPage /> },
    ],
  },
];

export default PublicRoutes;
