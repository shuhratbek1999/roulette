import React, { useState } from "react";
import { Layout } from "antd";
import {  useLocation } from "react-router-dom";
import "./index.style.scss";
import Sidebar from "../Sidebar";
import Navbar from "../Navbar";
import PageMenu from "../PageMenu";
const { Content } = Layout;

const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(window.innerWidth < 500);
  const { pathname } = useLocation();

  return (
    <Layout className="layout_wrap">
      {pathname.startsWith("/main/crm") || (
        <Navbar collapsed={collapsed} setCollapsed={setCollapsed} />
      )}{" "}
      <Layout className="main_wrap">
        <Sidebar collapsed={collapsed} />
        <Content>
          <div
            style={{
              minWidth: 310,
            }}
          >
            {children}
          </div>
        </Content>
      </Layout>
      <PageMenu />
    </Layout>
  );
};
export default MainLayout;
