import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import axios from "@/services/api/axios";

const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    user: null,
    shop: null,
    loading: true,
  });

  const getCurrentUser = async () => {
    try {
      const { data } = await axios.get("/auth/me");

      if (!data.success) {
        throw new Error(data.message || "Session validation failed.");
      }

      updateAuth({
        user: data.user,
        shop: data.shop,
        loading: false,
      });
    } catch (error) {
      console.log(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong.",
      );
      localStorage.removeItem("accessToken");

      updateAuth({
        user: null,
        shop: null,
        loading: false,
      });
    }
  };

  const updateAuth = (data) => {
    setAuth((prev) => ({
      ...prev,
      ...data,
    }));
  };

  const clearAuth = () => {
    setAuth({
      user: null,
      shop: null,
      loading: false,
    });
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  const value = {
    ...auth,
    isAuthenticated: Boolean(auth.user),
    updateAuth,
    clearAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
