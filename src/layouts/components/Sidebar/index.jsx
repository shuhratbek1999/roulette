import React, { useState } from "react";
import { Layout, Menu } from "antd";
import { NavLink } from "react-router-dom";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import UserInfo from "../UserInfo";
import menuItems from "../../../pages/menuItems";
import "./index.style.scss";
const { Sider } = Layout;

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Sider trigger={null} collapsible collapsed={collapsed}>
      <div className="menu-wrap">
        {menuItems.map(
          (item) =>
            item.inSidebar &&
            (!item?.hasPermission?.length ||
              item?.hasPermission?.includes(localStorage.getItem("role"))) && (
              <Menu key={item.key}>
                <NavLink to={item.path} activeClassName="menuTab active">
                  {item.icon}
                  <span>{item.messageId}</span>
                </NavLink>
              </Menu>
            )
        )}
      </div>
      <UserInfo />
    </Sider>
  );
};

export default Sidebar;
