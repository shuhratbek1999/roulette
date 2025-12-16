import React, { useState } from "react";
import { Button, Layout, Menu, theme } from "antd";
import { Link, useLocation } from "react-router-dom";
import "./index.style.scss";
import Sidebar from "../Sidebar";
import Navbar from "../Navbar";

const { Header, Sider, Content } = Layout;

const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(window.innerWidth < 500);
  const { pathname } = useLocation();

  return (
    <Layout style={{ height: "100vh", maxWidth: "1312px", margin: "0 auto", paddingTop: 28, paddingBottom: 28 }}>
      {pathname.startsWith("/main/crm") || (
        <Navbar collapsed={collapsed} setCollapsed={setCollapsed} />
      )}{" "}
      <Layout className="main_wrap" style={{ paddingTop: 20 }}>
        <Sidebar collapsed={collapsed} />
        <Content>
          <div
            style={{
              minWidth: 280,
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
