//This is uni auth system that contains user informations and actions such as login logout etc.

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

  useEffect(() => {
    const getAuthUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setUserData({
          user: null,
          isLoading: false,
          isAuthenticated: false,
        });
        return;
      }

      setAuthToken(token);

      jwtAxios
        .get("/user/get-profile")
        .then((userRes) => {
          setUserData({
            user: userRes?.data?.data?.user,
            isLoading: false,
            isAuthenticated: true,
          });
          setSiteId(userRes?.data?.data?.user?.site_id);
        })
        .catch(() => {
          setUserData({
            user: null,
            isLoading: false,
            isAuthenticated: false,
          });
        });
    };

    getAuthUser();
  }, []);

  const signInUser = async ({ phone, password, rememberMe }) => {
    setUserData((prev) => ({ ...prev, isLoading: true }));
    try {
      const res = await jwtAxios.post("/auth/login", {
        phone,
        password,
      });

      setAuthToken(res.data.data.token);

      const userRes = await jwtAxios.get("/user/get-profile/");
      setSiteId(userRes?.data?.data?.user?.site_id);

      setUserData({
        user: userRes?.data?.data?.user,
        isAuthenticated: true,
        isLoading: false,
      });

      rememberMe || localStorage.removeItem("token");
      navigate(defaultPage);
    } catch (error) {
      console.log(error);

      notification.error({
        message:
          error.response?.data?.error || "Username or password is incorrect",
      });
      setUserData({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  };

  const logout = async () => {
    setAuthToken();
    setSiteId();
    setUserData({
      user: null,
      isLoading: false,
      isAuthenticated: false,
    });
    navigate("/auth/login");
    // api.success({
    //   message: t("notification.success.logout"),
    // });
  };

  const refetchProfile = async () => {
    try {
      const userRes = await jwtAxios.get("/user/get-profile/");
      
      setSiteId(userRes?.data?.data?.user?.site_id);
      setUserData({
        user: userRes?.data?.data?.user,
        isAuthenticated: true,
        isLoading: false,
      });

      return res;
    } catch (error) {}
  };

  return (
    <>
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
    </>
  );
};
export default JWTAuthProvider;
