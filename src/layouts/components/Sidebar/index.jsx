import { useState } from "react";
import { Layout, Menu } from "antd";
import { NavLink, useLocation } from "react-router-dom";
import menuItems from "../../../pages/menuItems";
import "./index.style.scss";

const { Sider } = Layout;

const Sidebar = () => {
  const [collapsed] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  // SHOP uchun umumiy active logic
  const isShopActive =
    pathname === "/main/shop" ||
    pathname.startsWith("/main/shop/") ||
    pathname.startsWith("/main/product/");

  return (
    <Sider trigger={null} collapsible collapsed={collapsed}>
      <div className="menu-wrap">
        {menuItems.map(
          (item) =>
            item.inSidebar &&
            (!item?.hasPermission?.length ||
              item?.hasPermission?.includes(localStorage.getItem("role"))) && (
              <Menu key={item.key} selectable={false}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `menuTab ${
                      isActive || (item.key === "shop" && isShopActive)
                        ? "active"
                        : ""
                    }`
                  }
                >
                  {item.icon}
                  <span>{item.messageId}</span>
                </NavLink>
              </Menu>
            )
        )}
      </div>
    </Sider>
  );
};

export default Sidebar;