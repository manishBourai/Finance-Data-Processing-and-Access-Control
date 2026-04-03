import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../api/services";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = window.localStorage.getItem("finance-token");

    if (!token) {
      setLoading(false);
      return;
    }

    authApi
      .me()
      .then((response) => setUser(response.user))
      .catch(() => {
        window.localStorage.removeItem("finance-token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login: async (credentials) => {
        const response = await authApi.login(credentials);
        window.localStorage.setItem("finance-token", response.token);
        setUser(response.user);
      },
      logout: () => {
        window.localStorage.removeItem("finance-token");
        setUser(null);
      }
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
