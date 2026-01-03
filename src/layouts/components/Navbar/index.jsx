import React from "react";
import { Header } from "antd/es/layout/layout";
import { Link, useLocation } from "react-router-dom";
import { useNotificationStore } from "@/data/notificationStore";
import { getRouteMeta } from "@/shared/routes/helper";
import menuItems from "@/pages/menuItems";
import "./index.style.scss";

import CityModal from "../../../components/CityModal";
import NotificationModal from "../../../components/NotificationModal";
import logo from "../../../assets/logo.svg";
import walletIcon from "../../../assets/wallet.svg";
import locationIcon from "../../../assets/location-icon.svg";
import headsetIcon from "../../../assets/headset.svg";
import notificationIcon from "../../../assets/notification.svg";
import headAvatar from "../../../assets/head-avatar.png";
import plusIcon from "../../../assets/plus.svg";

export default function Navbar() {
  const { pathname } = useLocation();
  const routeMeta = getRouteMeta(pathname, menuItems);
  const isHome = pathname === "/main/home";
  const title = routeMeta?.messageId || "";

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = React.useState(false);
  const [selectedCity, setSelectedCity] = React.useState("Тверь");

  const { notifications, setNotifications } = useNotificationStore();
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setIsModalOpen(false);
  };

  return (
    <>
      <Header className="header">
        <div className="head_wrap">
          <a href="#" className="logo">
            <img src={logo} alt="Logo" />
            <h2>Roulette</h2>
          </a>

          <div className="head_info">
            <Link to={'/main/finance'} className="head_btn" id="walletBtn">
              <img src={walletIcon} alt="Wallet icon" />
              10 841 ₽
            </Link>
            <div className="city_tab">
              <button onClick={() => setIsModalOpen(true)} className="head_btn" id="locationBtn">
                <img src={locationIcon} alt="Location icon" />
                {selectedCity}
              </button>
            </div>
            <button className="head_tab" id="ContactBtn">
              <img src={headsetIcon} alt="headset icon" />
            </button>
            <button
              className="head_tab"
              onClick={() => setIsNotificationOpen(true)}
            >
              <img src={notificationIcon} alt="notification" />
              {unreadCount > 0 && <span>{unreadCount}</span>}
            </button>

            <Link to="/main/profile" className="head_btn" id="profileTab">
              <img src={headAvatar} alt="Avatar" className="avatar" />
              CRZ MNK
            </Link>
          </div>
        </div>

        <div className="head_mob">
          <div className="left">
            <Link to="/main/profile" className="head_avatar" id="profileTab">
              <img src={headAvatar} alt="Avatar" className="avatar" />
            </Link>
            {isHome && (
              <div className="profile_name">
                <b>CRZ MNK</b>
                <Link to={'/main/finance'} className="wallet_wrap" id="walletBtn">
                  <div className="head_wallet">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7.1233 7.25984C6.71472 7.19174 6.3283 7.46776 6.2602 7.87633C6.19211 8.28491 6.46812 8.67133 6.8767 8.73943L9.2191 9.12983C9.73614 9.216 10.2639 9.216 10.7809 9.12983L13.1233 8.73943C13.5319 8.67133 13.8079 8.28491 13.7398 7.87633C13.6717 7.46776 13.2853 7.19174 12.8767 7.25984L10.5343 7.65024C10.1805 7.7092 9.81946 7.7092 9.4657 7.65024L7.1233 7.25984Z" fill="#F9F6FB" />
                      <path d="M17.25 11.9996C17.25 11.5854 17.5858 11.2496 18 11.2496H19C19.4142 11.2496 19.75 11.5854 19.75 11.9996C19.75 12.4138 19.4142 12.7496 19 12.7496H18C17.5858 12.7496 17.25 12.4138 17.25 11.9996Z" fill="#F9F6FB" />
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M22 15.9996C22 18.2088 20.2091 19.9996 18 19.9996H6C3.79086 19.9996 2 18.2088 2 15.9996V7.99963C2 5.79049 3.79086 3.99963 6 3.99963H18C20.2091 3.99963 22 5.79049 22 7.99963V15.9996ZM6 5.49963H18C19.3807 5.49963 20.5 6.61892 20.5 7.99963H18C15.7909 7.99963 14 9.79049 14 11.9996C14 14.2088 15.7909 15.9996 18 15.9996L20.5 15.9996C20.5 17.3803 19.3807 18.4996 18 18.4996H6C4.61929 18.4996 3.5 17.3803 3.5 15.9996V7.99963C3.5 6.61892 4.61929 5.49963 6 5.49963ZM20.5 9.49963H18C16.6193 9.49963 15.5 10.6189 15.5 11.9996C15.5 13.3803 16.6193 14.4996 18 14.4996H20.5V9.49963Z" fill="#F9F6FB" />
                    </svg>
                    10 841 ₽
                  </div>
                  <img src={plusIcon} alt="Plus icon" />
                </Link>
              </div>
            )}
          </div>
          {!isHome && (
            <h4 className="head_text">
              {title}
            </h4>
          )}
          <div className="right">
            {isHome && (
              <button className="head_tab" id="ContactBtn">
                <img src={headsetIcon} alt="headset icon" />
              </button>
            )}
            <Link to={'/main/notification'}
              className="head_tab"
            >
              <img src={notificationIcon} alt="notification" />
              {unreadCount > 0 && <span>{unreadCount}</span>}
            </Link>
          </div>
        </div>
      </Header>

      <CityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelectCity={handleCitySelect}
        currentCity={selectedCity}
      />
      <NotificationModal
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        notifications={notifications}
        setNotifications={setNotifications}
      />
    </>
  );
}
