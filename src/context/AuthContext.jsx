// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { api } from "../utils/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check for stored user data on app load
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      setLoading(true);

      // For demo purposes - simulate API call
      // Replace this with your actual API endpoint
      // const response = await api.post("/auth/login", { email, password });

      // DEMO: Simulate successful login for testing
      // Remove this and uncomment the API call above when your backend is ready
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate network delay

      // Demo user data
      const userData = {
        id: 1,
        name: email.split("@")[0],
        email: email,
        phone: "+1234567890",
      };
      const token = "demo_token_12345";

      // For actual API, use this structure:
      // const response = await api.post("/auth/login", { email, password });
      // const userData = response.user || response.data?.user || response;
      // const token = response.token || response.data?.token;

      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
        return { success: true };
      } else {
        throw new Error("No token received");
      }
    } catch (error) {
      console.error("Login error:", error);
      setError(error.message || "Login failed. Please try again.");
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setError(null);
      setLoading(true);

      // For demo purposes - simulate API call
      // Replace this with your actual API endpoint
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate network delay

      // For actual API, use this:
      // const response = await api.post("/auth/register", userData);

      return { success: true };
    } catch (error) {
      console.error("Registration error:", error);
      setError(error.message || "Registration failed. Please try again.");
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const updateUser = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
