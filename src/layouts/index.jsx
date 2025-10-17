import React from "react";
import { useAuthDatas } from "../auth/JWTAuthProvider";
import useRouteGenerator from "../shared/utils/routeGenerator";
import { Navigate, useLocation } from "react-router-dom";
import Loading from "./components/Loading";
import authRoutes from "../pages/auth";
// import menuItems from "../pages/main";
import errorRoutes from "../pages/error";
import AuthLayout from "./components/AuthLayout/index";
import MainLayout from "./components/MainLayout/index";
import { defaultPage } from "../shared/const";
import menuItems from "../pages/menuItems";

function AppLayout() {
  const { isAuthenticated, isLoading } = useAuthDatas();

  const { pathname } = useLocation();

  const routes = useRouteGenerator(
    isAuthenticated
      ? [
          ...errorRoutes,
          ...menuItems,
          ...authRoutes.map((route) => ({
            path: route.path,
            element: <Navigate to={defaultPage}></Navigate>,
          })),
          {
            path: "/",
            element: <Navigate to={defaultPage} />,
          },
          {
            path: "*",
            element: <Navigate to="/error/not-found" />,
          },
        ]
      : [
          ...errorRoutes,
          ...authRoutes,
          ...menuItems.map((route) => ({
            path: route.path,
            element: <Navigate to={"/auth/login"}></Navigate>,
          })),
          {
            path: "/",
            element: <Navigate to="/auth/login" />,
          },
          {
            path: "*",
            element: <Navigate to="/error/not-found" />,
          },
        ]
  );

  if (isLoading) {
    return <Loading></Loading>;
  }

  if (isAuthenticated) {
    return <MainLayout>{routes}</MainLayout>;
  }

  return <AuthLayout>{routes}</AuthLayout>;
}

export default AppLayout;
