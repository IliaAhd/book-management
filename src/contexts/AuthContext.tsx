// src/contexts/AuthContext.tsx
import React, {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AuthContext } from "../hooks/useAuth";
import { authApi } from "../services/authApi";
import type { AuthContextType, User } from "../types/auth";
import { cookieUtils } from "../utils/cookie";
import NProgress from "../utils/progress";

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    NProgress.start();

    try {
      const response = await authApi.login({ email, password });
      cookieUtils.setToken(response.token);
      setUser(response.user);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
      NProgress.done();
    }
  }, []);

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      setLoading(true);
      setError(null);
      NProgress.start();

      try {
        const response = await authApi.register({ name, email, password });
        cookieUtils.setToken(response.token);
        setUser(response.user);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Registration failed";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
        NProgress.done();
      }
    },
    [],
  );

  const logout = useCallback(async () => {
    cookieUtils.removeToken();
    setUser(null);
    setError(null);
  }, []);

  useEffect(() => {
    const restoreSession = async () => {
      setLoading(true);

      const token = cookieUtils.getToken();
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const currentUser = await authApi.me(token);
        setUser(currentUser);
      } catch {
        cookieUtils.removeToken();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    void restoreSession();
  }, []);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      loading,
      login,
      register,
      logout,
      isAuthenticated: Boolean(user),
      error,
      clearError,
    }),
    [clearError, error, loading, login, logout, register, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
