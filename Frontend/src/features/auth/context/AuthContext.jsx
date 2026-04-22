import { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { getMeApi, loginApi, logoutApi, registerApi } from "../api/authApi";
import { getApiErrorMessage } from "../utils/authHelpers";
import { AuthContext } from "./authContextValue";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  const refreshAuthUser = useCallback(async () => {
    try {
      const data = await getMeApi();
      setUser(data?.data?.user || null);
      return data?.data?.user || null;
    } catch {
      setUser(null);
      return null;
    }
  }, []);

  useEffect(() => {
    const initAuth = async () => {
      await refreshAuthUser();
      setIsInitializing(false);
    };

    initAuth();
  }, [refreshAuthUser]);

  const register = useCallback(async (payload) => {
    try {
      const data = await registerApi(payload);
      const nextUser = data?.data?.user || null;
      setUser(nextUser);
      return { success: true, data };
    } catch (error) {
      const message = getApiErrorMessage(error, "Registration failed");
      return { success: false, message };
    }
  }, []);

  const login = useCallback(async (payload) => {
    try {
      const data = await loginApi(payload);
      const nextUser = data?.data?.user || null;
      setUser(nextUser);
      return { success: true, data };
    } catch (error) {
      const message = getApiErrorMessage(error, "Login failed");
      return { success: false, message };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutApi();
    } finally {
      setUser(null);
      toast.success("You've been signed out.");
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isInitializing,
      register,
      login,
      logout,
      refreshAuthUser,
    }),
    [user, isInitializing, register, login, logout, refreshAuthUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
