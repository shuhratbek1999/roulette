import React, { useEffect, useState } from "react";
import { Header } from "antd/es/layout/layout";
import { Link, useLocation } from "react-router-dom";
import jwtAxios from "@/auth/jwt-api";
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

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const [user, setUser] = useState(null);
  const [selectedCity, setSelectedCity] = useState("—");
  const [city, setCity] = useState(null);

  const { notifications, setNotifications } = useNotificationStore();
  const unreadCount = notifications.filter(n => !n.isRead).length;

  /* ---------------- FETCH USER ---------------- */
  const fetchMe = async () => {
    try {
      const res = await jwtAxios.post("/users/me");
      if (res.data?.status) {
        setUser(res.data.user);
        setSelectedCity(res.data.user.city_id ? `Город #${res.data.user.city_id}` : "Не выбран");
      }
    } catch (err) {
      console.error("User fetch error:", err);
    }
  };

  useEffect(() => {
    fetchMe();
  }, []);

  const handleCitySelect = (city) => {
    setCity(city);
    localStorage.setItem("selectedCity", JSON.stringify(city));
  };
  useEffect(() => {
    const savedCity = localStorage.getItem("selectedCity");
    if (savedCity) {
      setCity(JSON.parse(savedCity));
    }
  }, []);



  const balanceRub = user?.balance_rub ?? 0;
  const username = user?.username ?? "—";
  const avatar = user?.photo || headAvatar;

  return (
    <>
      <Header className="header">
        <div className="head_wrap">
          <Link to="/main/home" className="logo">
            <img src={logo} alt="Logo" />
            <h2>Roulette</h2>
          </Link>

          <div className="head_info">
            <Link to="/main/finance" className="head_btn" id="walletBtn">
              <img src={walletIcon} alt="Wallet icon" />
              {balanceRub.toLocaleString("ru-RU")} ₽
            </Link>

            <div className="city_tab">
              <button onClick={() => setIsModalOpen(true)} className="head_btn">
                <img src={locationIcon} />
                {city ? city.name : "Выбрать город"}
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
              <img src={avatar} alt="Avatar" className="avatar" />
              {username}
            </Link>
          </div>
        </div>

        {/* ---------------- MOBILE ---------------- */}
        <div className="head_mob">
          <div className="left">
            <Link to="/main/profile" className="head_avatar" id="profileTab">
              <img src={avatar} alt="Avatar" className="avatar" />
            </Link>

            {isHome && (
              <div className="profile_name">
                <b>{username}</b>

                <Link to="/main/finance" className="wallet_wrap" id="walletBtn">
                  <div className="head_wallet">
                    <img src={walletIcon} alt="wallet" />
                    {balanceRub.toLocaleString("ru-RU")} ₽
                  </div>
                  <img src={plusIcon} alt="Plus icon" />
                </Link>
              </div>
            )}
          </div>

          {!isHome && <h4 className="head_text">{title}</h4>}

          <div className="right">
            {isHome && (
              <button className="head_tab" id="ContactBtn">
                <img src={headsetIcon} alt="headset icon" />
              </button>
            )}

            <Link to="/main/notification" className="head_tab">
              <img src={notificationIcon} alt="notification" />
              {unreadCount > 0 && <span>{unreadCount}</span>}
            </Link>
          </div>
        </div>
      </Header>

      {/* ---------------- MODALS ---------------- */}
      <CityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelectCity={handleCitySelect}
        currentCityId={city?.id}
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

