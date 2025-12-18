import React from "react";
import { Header } from "antd/es/layout/layout";
import "./index.style.scss";

import logo from "../../../assets/logo.svg";
import walletIcon from "../../../assets/wallet.svg";
import locationIcon from "../../../assets/location-icon.svg";
import headsetIcon from "../../../assets/headset.svg";
import notificationIcon from "../../../assets/notification.svg";
import headAvatar from "../../../assets/head-avatar.png";
import { Link } from "react-router-dom";

export default function Navbar({ collapsed, setCollapsed }) {
  return (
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
          <button className="head_btn" id="locationBtn">
            <img src={locationIcon} alt="Location icon" />
            Тверь
          </button>
          <button className="head_tab" id="ContactBtn">
            <img src={headsetIcon} alt="headset icon" />
          </button>
          <button className="head_tab" id="notificationBtn">
            <img src={notificationIcon} alt="notification icon" />
            <span>8</span>
          </button>
          <Link to="/main/profile" className="head_btn" id="profileTab">
            <img src={headAvatar} alt="Avatar" className="avatar" />
            CRZ MNK
          </Link>

        </div>
      </div>
    </Header>
  );
}
