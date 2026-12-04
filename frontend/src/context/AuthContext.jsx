import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("cinevault_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() =>
    localStorage.getItem("cinevault_token")
  );
  const [loading, setLoading] = useState(() =>
    Boolean(localStorage.getItem("cinevault_token"))
  );

  useEffect(() => {
    const handleTokenRefreshed = (event) => {
      const { token: newToken, user: refreshedUser } = event.detail || {};
      if (newToken) setToken(newToken);
      if (refreshedUser) setUser(refreshedUser);
    };

    const handleAuthExpired = () => {
      setUser(null);
      setToken(null);
    };

    window.addEventListener("cinevault:token-refreshed", handleTokenRefreshed);
    window.addEventListener("cinevault:auth-expired", handleAuthExpired);
    return () => {
      window.removeEventListener(
        "cinevault:token-refreshed",
        handleTokenRefreshed
      );
      window.removeEventListener("cinevault:auth-expired", handleAuthExpired);
    };
  }, []);

  useEffect(() => {
    const verifySession = async () => {
      const storedToken = localStorage.getItem("cinevault_token");
      if (!storedToken) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get("/auth/me");
        setUser(data.user);
        setToken(localStorage.getItem("cinevault_token"));
        localStorage.setItem("cinevault_user", JSON.stringify(data.user));
      } catch {
        setToken(null);
        setUser(null);
        localStorage.removeItem("cinevault_token");
        localStorage.removeItem("cinevault_user");
      } finally {
        setLoading(false);
      }
    };

    verifySession();
  }, []);

  const saveSession = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem("cinevault_user", JSON.stringify(userData));
    localStorage.setItem("cinevault_token", authToken);
  };

  const login = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    saveSession(data.user, data.token);
    return data;
  };

  const register = async (formData) => {
    const { data } = await api.post("/auth/register", formData);
    saveSession(data.user, data.token);
    return data;
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // Clear local session even if server logout request fails
    } finally {
      setUser(null);
      setToken(null);
      localStorage.removeItem("cinevault_token");
      localStorage.removeItem("cinevault_user");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
