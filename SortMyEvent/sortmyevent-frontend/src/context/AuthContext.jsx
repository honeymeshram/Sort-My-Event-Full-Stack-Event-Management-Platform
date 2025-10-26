// src/context/AuthContext.jsx
import { createContext, useContext, useState } from "react";
import api from "../api/axiosClient";
import { toast } from "react-toastify";

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("sme_user") || "null")
  );
  const [token, setToken] = useState(() =>
    localStorage.getItem("sme_token")
  );

  const login = async (username, password) => {
    try {
      const { data } = await api.post("/auth/login", { username, password });

      const userData = {
        id: data.id,
        username: data.username,
        fullName: data.fullName,
        email: data.email,
        role: data.role
      };

      setToken(data.token);
      setUser(userData);
      localStorage.setItem("sme_token", data.token);
      localStorage.setItem("sme_user", JSON.stringify(userData));

      toast.success("Logged in successfully!");
      return userData;
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
      throw err;
    }
  };

  const signup = async (formValues) => {
    try {
      let payload = {
        username: formValues.username,
        password: formValues.password,
        email: formValues.email,
        fullName: formValues.fullName,
        phone: formValues.phone,
        address: formValues.address || "",
        role: formValues.role
      };

      if (formValues.role === "VENDOR") {
        payload = {
          ...payload,
          companyName: formValues.companyName,
          servicesProvided: formValues.servicesProvided || [],
          experienceYears: formValues.experienceYears || 0,
          gstNumber: formValues.gstNumber || ""
        };
      }

      const { data } = await api.post("/auth/signup", payload);

      const userData = {
        id: data.id,
        username: data.username,
        fullName: data.fullName,
        email: data.email,
        role: data.role
      };

      setToken(data.token);
      setUser(userData);
      localStorage.setItem("sme_token", data.token);
      localStorage.setItem("sme_user", JSON.stringify(userData));

      toast.success("Account created successfully!");
      return userData;
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");
      throw err;
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("sme_token");
    localStorage.removeItem("sme_user");
    toast.info("Logged out");
  };

  return (
    <AuthCtx.Provider value={{ user, token, login, signup, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}
