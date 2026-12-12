import { Navigate, Outlet } from "react-router-dom";
import useAuth from "@/context/auth/useAuth";
import Loader from "@/components/common/Loader";

const AuthHandler = ({ requireAuth = true }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <Loader />;

  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!requireAuth && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default AuthHandler;
