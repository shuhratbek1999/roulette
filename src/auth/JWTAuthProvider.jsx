import { createContext, useContext, useEffect, useState } from "react";
import jwtAxios, { setAuthToken, setSiteId } from "./jwt-api";
import { useNavigate } from "react-router-dom";
import { notification } from "antd";
import { defaultPage } from "../shared/const";

const JWTDataContext = createContext({});
const JWTActionsContext = createContext({});

export const useAuthDatas = () => useContext(JWTDataContext);
export const useAuthActions = () => useContext(JWTActionsContext);

const JWTAuthProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  const navigate = useNavigate();

  // refresh token orqali yangi access token olish
  const refreshAccessToken = async () => {
    try {
      const refreshToken = localStorage.getItem("refresh_token");
      if (!refreshToken) return null;

      const res = await jwtAxios.post("/auth/refresh", {
        refresh_token: refreshToken,
      });

      const { access_token, user } = res.data.result;
      localStorage.setItem("token", access_token);
      setAuthToken(access_token);

      setUserData({
        user,
        isAuthenticated: true,
        isLoading: false,
      });

      return access_token;
    } catch (err) {
      console.error("Refresh token xatosi:", err);
      return null;
    }
  };

  // sahifa ochilganda foydalanuvchini olish
  useEffect(() => {
    const getAuthUser = async () => {
      let token = localStorage.getItem("token");

      if (!token) {
        setUserData({
          user: null,
          isLoading: false,
          isAuthenticated: false,
        });
        return;
      }

      // -------------
      setAuthToken(token);

      // Get user -----
      try {
        const userRes = await jwtAxios.get("/auth/check-token");
        const uData = localStorage.getItem("user");
        setUserData({
          user: uData ? JSON.parse(uData) : null,
          isAuthenticated: true,
          isLoading: false,
        });
        setSiteId(userRes?.data?.result?.user?.site_id);
      } catch (err) {
        if (err.response?.status === 401) {
          console.error("Check token xatosi:", err);
          const newToken = await refreshAccessToken();
          if (!newToken) {
            logout();
          }
        } else {
          setUserData({
            user: null,
            isLoading: false,
            isAuthenticated: false,
          });
        }
      }
    };

    getAuthUser();
  }, []);

  // Login
  const signInUser = async ({ login, password }) => {
    setUserData((prev) => ({ ...prev, isLoading: true }));

    try {
      const res = await jwtAxios.post("/auth/sign-in", {
        login,
        password,
      });

      const { access_token, refresh_token, user } = res.data.result;

      // Tokenlarni saqlash
      setAuthToken(access_token);
      localStorage.setItem("token", access_token);
      localStorage.setItem("refresh_token", refresh_token);
      if (user?.role) {
        localStorage.setItem("role", user.role);
        localStorage.setItem("user", JSON.stringify(user));
      }

      setUserData({
        user,
        isAuthenticated: true,
        isLoading: false,
      });

      navigate(defaultPage);
    } catch (error) {
      console.log(error);

      notification.error({
        message: error.response?.data?.message || "Login yoki parol noto‘g‘ri",
      });

      setUserData({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  };

  // Logout
  const logout = async () => {
    setAuthToken();
    setSiteId();

    localStorage.removeItem("token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");

    setUserData({
      user: null,
      isLoading: false,
      isAuthenticated: false,
    });
    navigate("/auth/login");
  };

  // refetchProfile
  const refetchProfile = async () => {
    try {
      // const userRes = await jwtAxios.get("/auth/sign-in");

      // setSiteId(userRes?.data?.result?.user?.site_id);
      // setUserData({
      //   user: userRes?.data?.result?.user,
      //   isAuthenticated: true,
      //   isLoading: false,
      // });
      // localStorage.setItem("role", user.role || "");

      const userRes = await jwtAxios.get("/auth/sign-in");
      const user = userRes?.data?.result?.user;

      if (user) {
        setSiteId(user.site_id);
        setUserData({
          user,
          isAuthenticated: true,
          isLoading: false,
        });
        localStorage.setItem("role", user.role || "");
      }


      return userRes;
    } catch (error) {
      console.error("Profile refetch xatosi:", error);
      return null;
    }
  };

  return (
    <JWTDataContext.Provider
      value={{
        ...userData,
      }}
    >
      <JWTActionsContext.Provider
        value={{
          signInUser,
          logout,
          refetchProfile,
        }}
      >
        {children}
      </JWTActionsContext.Provider>
    </JWTDataContext.Provider>
  );
};

export default JWTAuthProvider;