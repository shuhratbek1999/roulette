import React, { useState } from "react";
import { Button, Layout, Menu, theme } from "antd";
import { Link, useLocation } from "react-router-dom";
import Sidebar from "../Sidebar";
import "./index.style.scss";
import Navbar from "../Navbar";

const { Header, Sider, Content } = Layout;

const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(window.innerWidth < 500);
  const { pathname } = useLocation();

  return (
    <Layout style={{ height: "100vh" }}>
      <Sidebar collapsed={collapsed} />
      <Layout>
        {pathname.startsWith("/main/crm") || (
          <Navbar collapsed={collapsed} setCollapsed={setCollapsed} />
        )}{" "}
        <Content
          style={{
            overflow: "auto",
          }}
        >
          <div
            style={{
              minWidth: 280,
              // padding: "clamp(10px,3%,30px)",
            }}
          >
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};
export default MainLayout;
