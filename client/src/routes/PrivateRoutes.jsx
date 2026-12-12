import AuthHandler from "../AuthHandler";

/** @type {import("react-router-dom").RouteObject[]} */
const PrivateRoutes = [
  {
    element: <AuthHandler requireAuth={true} />,
    children: [
      { path: "/dashboard", element: <>Dashboard</> },
      { path: "/categories", element: <>Categories</> },
      { path: "/items", element: <>Items</> },
    ],
  },
];

export default PrivateRoutes;
