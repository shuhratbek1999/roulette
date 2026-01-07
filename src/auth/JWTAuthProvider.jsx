import React, { createContext, useContext, useEffect, useState } from "react";
import jwtAxios, { setAuthToken } from "./jwt-api";

const AuthContext = createContext(null);

export const JWTAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const initAuth = async () => {
      if (!token) {
        setIsLoading(false);
        return;
      }
      try {
        setAuthToken(token);
        const res = await jwtAxios.post("/users/me");
        setUser(res.data.user);
        setIsAuthenticated(true);
      } catch (err) {
        logout();
      } finally {
        setIsLoading(false);
      }
    };
    initAuth();
  }, []);

  const login = async (data) => {
    const res = await jwtAxios.post("/users/auth", data);
    const token = res.data.access_token;

    localStorage.setItem("token", token);
    setAuthToken(token);

    const me = await jwtAxios.post("/users/me");
    setUser(me.data.user);
    setIsAuthenticated(true);

    return true; 
  };

  const signUpUser = async (data) => {
    try {
      const res = await jwtAxios.post("/users/reg", data);

      const token = res.data.access_token;
      if (token) {
        localStorage.setItem("token", token);
        setAuthToken(token);

        const me = await jwtAxios.post("/users/me");
        setUser(me.data.user);
        setIsAuthenticated(true);
      }

      return res.data;
    } catch (err) {
      console.error("Registration xatosi:", err);
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setAuthToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        login,
        logout,
        signUpUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthDatas = () => useContext(AuthContext);
